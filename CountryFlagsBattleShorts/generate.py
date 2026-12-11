import argparse
import math
import random
import subprocess
import wave
from pathlib import Path

import cv2
import imageio_ffmpeg
import numpy as np
import requests
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
FLAGS = ROOT / "assets" / "flags"
W, H, FPS = 720, 1280, 30

COUNTRIES = {
    "IN": "India", "US": "USA", "GB": "UK", "JP": "Japan", "BR": "Brazil",
    "FR": "France", "DE": "Germany", "IT": "Italy", "ES": "Spain",
    "CA": "Canada", "KR": "South Korea", "CN": "China", "RU": "Russia",
    "MX": "Mexico", "AU": "Australia", "TR": "Turkey", "AR": "Argentina",
    "PT": "Portugal", "NL": "Netherlands", "ID": "Indonesia", "PK": "Pakistan",
    "BD": "Bangladesh", "LK": "Sri Lanka", "NP": "Nepal", "SA": "Saudi Arabia",
    "EG": "Egypt", "NG": "Nigeria", "ZA": "South Africa", "UA": "Ukraine",
    "SE": "Sweden", "NO": "Norway", "CH": "Switzerland", "GR": "Greece",
    "PL": "Poland", "TH": "Thailand", "VN": "Vietnam", "PH": "Philippines",
}

_FONT_CACHE: dict[tuple[int, bool], ImageFont.ImageFont] = {}
_TEXT_CACHE: dict[tuple, tuple[np.ndarray, np.ndarray]] = {}


def font(size: int, bold: bool = True) -> ImageFont.ImageFont:
    key = (size, bold)
    if key in _FONT_CACHE:
        return _FONT_CACHE[key]
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "C:/Windows/Fonts/segoeui.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    loaded = None
    for f in candidates:
        if Path(f).exists():
            loaded = ImageFont.truetype(f, size)
            break
    if loaded is None:
        loaded = ImageFont.load_default()
    _FONT_CACHE[key] = loaded
    return loaded


def _make_fallback_flag(code: str) -> Image.Image:
    rng = random.Random(code)
    c1 = (rng.randint(50, 220), rng.randint(50, 220), rng.randint(50, 220), 255)
    c2 = (rng.randint(30, 200), rng.randint(30, 200), rng.randint(30, 200), 255)
    im = Image.new("RGBA", (320, 200), c1)
    d = ImageDraw.Draw(im)
    d.rectangle((0, 67, 320, 134), fill=c2)
    f = font(64)
    box = d.textbbox((0, 0), code, font=f)
    tx = (320 - (box[2] - box[0])) // 2
    ty = (200 - (box[3] - box[1])) // 2 - 6
    d.text((tx, ty), code, font=f, fill=(255, 255, 255, 255), stroke_width=4, stroke_fill=(0, 0, 0, 255))
    return im


def get_flag(code: str) -> Image.Image:
    code = code.upper()
    FLAGS.mkdir(parents=True, exist_ok=True)
    path = FLAGS / f"{code.lower()}.png"
    if not path.exists():
        try:
            url = f"https://flagcdn.com/w320/{code.lower()}.png"
            r = requests.get(url, timeout=15)
            r.raise_for_status()
            path.write_bytes(r.content)
        except Exception:
            return _make_fallback_flag(code)
    try:
        return Image.open(path).convert("RGBA")
    except Exception:
        return _make_fallback_flag(code)


def make_ball_sprite(code: str, diameter: int) -> tuple[np.ndarray, np.ndarray]:
    flag = get_flag(code)
    canvas = Image.new("RGBA", (diameter, diameter), (25, 25, 35, 255))
    scale = max(diameter / flag.width, diameter / flag.height)
    resized = flag.resize(
        (max(1, int(flag.width * scale)), max(1, int(flag.height * scale))),
        Image.Resampling.LANCZOS,
    )
    x = (diameter - resized.width) // 2
    y = (diameter - resized.height) // 2
    canvas.alpha_composite(resized, (x, y))

    mask = Image.new("L", (diameter, diameter), 0)
    ImageDraw.Draw(mask).ellipse((2, 2, diameter - 3, diameter - 3), fill=255)
    canvas.putalpha(mask)

    d = ImageDraw.Draw(canvas)
    d.ellipse((3, 3, diameter - 4, diameter - 4), outline=(14, 14, 24, 255), width=max(5, diameter // 32))
    eye_y = int(diameter * 0.42)
    for ex in (int(diameter * 0.38), int(diameter * 0.62)):
        d.ellipse(
            (ex - diameter * 0.068, eye_y - diameter * 0.095, ex + diameter * 0.068, eye_y + diameter * 0.095),
            fill=(255, 255, 255, 255),
            outline=(0, 0, 0, 255),
            width=3,
        )
        d.ellipse(
            (ex - diameter * 0.028, eye_y - diameter * 0.042, ex + diameter * 0.035, eye_y + diameter * 0.045),
            fill=(15, 15, 20, 255),
        )

    rgba = np.array(canvas, dtype=np.uint8)
    bgr = cv2.cvtColor(rgba[:, :, :3], cv2.COLOR_RGB2BGR)
    alpha = (rgba[:, :, 3:4].astype(np.float32)) / 255.0
    return bgr, alpha


def blend_sprite(frame: np.ndarray, bgr: np.ndarray, alpha: np.ndarray, cx: int, cy: int) -> None:
    h, w = bgr.shape[:2]
    x1 = cx - w // 2
    y1 = cy - h // 2
    x2 = x1 + w
    y2 = y1 + h

    fx1, fy1 = max(0, x1), max(0, y1)
    fx2, fy2 = min(frame.shape[1], x2), min(frame.shape[0], y2)
    if fx1 >= fx2 or fy1 >= fy2:
        return

    sx1, sy1 = fx1 - x1, fy1 - y1
    sx2, sy2 = sx1 + (fx2 - fx1), sy1 + (fy2 - fy1)

    roi = frame[fy1:fy2, fx1:fx2].astype(np.float32)
    src = bgr[sy1:sy2, sx1:sx2].astype(np.float32)
    a = alpha[sy1:sy2, sx1:sx2]
    frame[fy1:fy2, fx1:fx2] = (src * a + roi * (1.0 - a)).astype(np.uint8)


def _render_text_patch(text: str, size: int, color_rgb: tuple[int, int, int], stroke: int) -> tuple[np.ndarray, np.ndarray]:
    key = (text, size, color_rgb, stroke)
    if key in _TEXT_CACHE:
        return _TEXT_CACHE[key]
    f = font(size)
    dummy = Image.new("RGBA", (10, 10), (0, 0, 0, 0))
    d = ImageDraw.Draw(dummy)
    box = d.textbbox((0, 0), text, font=f, stroke_width=stroke)
    pad = stroke + 6
    tw = max(4, (box[2] - box[0]) + pad * 2)
    th = max(4, (box[3] - box[1]) + pad * 2)
    img = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
    ImageDraw.Draw(img).text(
        (pad - box[0], pad - box[1]),
        text,
        font=f,
        fill=(*color_rgb, 255),
        stroke_width=stroke,
        stroke_fill=(0, 0, 0, 255),
    )
    arr = np.array(img, dtype=np.uint8)
    bgr = cv2.cvtColor(arr[:, :, :3], cv2.COLOR_RGB2BGR)
    alpha = arr[:, :, 3:4].astype(np.float32) / 255.0
    if len(_TEXT_CACHE) > 256:
        _TEXT_CACHE.clear()
    _TEXT_CACHE[key] = (bgr, alpha)
    return bgr, alpha


def draw_text(
    frame: np.ndarray,
    text: str,
    y: int,
    size: int = 46,
    color_bgr: tuple[int, int, int] = (255, 255, 255),
    stroke: int = 4,
    cx: int | None = None,
) -> None:
    color_rgb = (color_bgr[2], color_bgr[1], color_bgr[0])
    bgr, alpha = _render_text_patch(text, size, color_rgb, stroke)
    th, tw = bgr.shape[:2]
    center_x = W // 2 if cx is None else cx
    center_x = max(tw // 2 + 6, min(W - tw // 2 - 6, center_x))
    blend_sprite(frame, bgr, alpha, center_x, y + th // 2)


def make_music(path: Path, duration: float, hit_times: list[float], ko_times: list[float], bpm: int = 150) -> None:
    sr = 44100
    n = int(sr * duration)
    audio = np.zeros(n, dtype=np.float32)
    beat = 60.0 / bpm
    rng = np.random.default_rng(2026)

    for start in np.arange(0, duration, beat):
        i = int(start * sr)
        length = min(int(0.22 * sr), n - i)
        if length > 0:
            tt = np.arange(length) / sr
            sweep = 92 - 58 * np.minimum(tt / 0.22, 1)
            kick = np.sin(2 * np.pi * sweep * tt) * np.exp(-tt * 19)
            audio[i:i + length] += 0.65 * kick
        if int(round(start / beat)) % 4 in (1, 3):
            length = min(int(0.13 * sr), n - i)
            if length > 0:
                tt = np.arange(length) / sr
                noise = rng.normal(0, 1, length).astype(np.float32)
                env = np.exp(-tt * 28)
                audio[i:i + length] += 0.20 * noise * env + 0.09 * np.sin(2 * np.pi * 190 * tt) * env

    for start in np.arange(0, duration, beat / 2):
        i = int(start * sr)
        length = min(int(0.035 * sr), n - i)
        if length > 0:
            tt = np.arange(length) / sr
            noise = rng.normal(0, 1, length).astype(np.float32)
            audio[i:i + length] += 0.065 * noise * np.exp(-tt * 95)

    notes = [55.0, 55.0, 65.4, 49.0, 55.0, 73.4, 65.4, 49.0]
    for k, start in enumerate(np.arange(0, duration, beat)):
        i = int(start * sr)
        length = min(int(beat * 0.88 * sr), n - i)
        if length > 0:
            tt = np.arange(length) / sr
            freq = notes[k % len(notes)]
            bass = np.sin(2 * np.pi * freq * tt) + 0.35 * np.sin(2 * np.pi * freq * 2 * tt)
            bass = np.tanh(bass * 2.4) * np.exp(-tt * 1.5)
            audio[i:i + length] += 0.20 * bass

    # Add real collision hit SFX
    for t_hit in hit_times:
        i = int(t_hit * sr)
        length = min(int(0.09 * sr), n - i)
        if 0 <= i < n and length > 0:
            tt = np.arange(length) / sr
            thud = np.sin(2 * np.pi * (240 - 160 * tt / 0.09) * tt) * np.exp(-tt * 38)
            audio[i:i + length] += 0.35 * thud

    # Add knockout boom SFX
    for t_ko in ko_times:
        i = int(t_ko * sr)
        length = min(int(0.35 * sr), n - i)
        if 0 <= i < n and length > 0:
            tt = np.arange(length) / sr
            boom = np.sin(2 * np.pi * (150 - 110 * tt / 0.35) * tt) * np.exp(-tt * 7)
            crackle = rng.normal(0, 1, length).astype(np.float32) * np.exp(-tt * 12)
            audio[i:i + length] += 0.45 * boom + 0.20 * crackle

    audio = np.tanh(audio * 1.35)
    pcm = (audio * 0.82 * 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def generate(
    codes: list[str],
    duration: int,
    output: Path,
    seed: int | None = None,
    fps: int = 30,
    resolution: str = "720p",
) -> None:
    if resolution == "16k":
        W, H = 8640, 15360
    elif resolution == "8k":
        W, H = 4320, 7680
    elif resolution == "4k":
        W, H = 2160, 3840
    elif resolution == "1080p":
        W, H = 1080, 1920
    else:
        W, H = 720, 1280
    FPS = fps

    rng = random.Random(seed)
    diameter = int(178 * (W / 720.0))
    radius = diameter / 2.0
    arena_left, arena_right = int(26 * (W / 720.0)), W - int(26 * (W / 720.0))
    arena_top, arena_bottom = int(260 * (H / 1280.0)), H - int(80 * (H / 1280.0))

    balls = []
    spacing = (arena_right - arena_left - 180) / max(1, len(codes) - 1)
    for idx, code in enumerate(codes):
        bgr, alpha = make_ball_sprite(code, diameter)
        bx = arena_left + 90 + idx * spacing + rng.uniform(-25, 25)
        by = rng.uniform(arena_top + 140, arena_top + 420)
        balls.append({
            "code": code,
            "name": COUNTRIES.get(code, code),
            "bgr": bgr,
            "alpha": alpha,
            "x": bx,
            "y": by,
            "vx": rng.choice([-1, 1]) * rng.uniform(210, 320),
            "vy": rng.uniform(-160, 160),
            "hp": 100.0,
            "alive": True,
            "flash": 0.0,
            "cooldown": 0.0,
        })

    # Pre-build static background
    bg = np.zeros((H, W, 3), dtype=np.uint8)
    y_grad = (14 + 16 * np.arange(H, dtype=np.float32) / H).astype(np.uint8)
    bg[:, :, 0] = (y_grad + 18)[:, None]
    bg[:, :, 1] = y_grad[:, None]
    bg[:, :, 2] = (y_grad + 8)[:, None]
    for x in range(arena_left, arena_right, 60):
        cv2.line(bg, (x, arena_top), (x, arena_bottom), (35, 32, 55), 1)
    for y in range(arena_top, arena_bottom, 60):
        cv2.line(bg, (arena_left, y), (arena_right, y), (35, 32, 55), 1)
    cv2.rectangle(bg, (arena_left, arena_top), (arena_right, arena_bottom), (105, 80, 180), 3)
    draw_text(bg, "COUNTRY FLAGS BATTLE", 50, 42, (255, 255, 255))
    draw_text(bg, "WHO WILL WIN?", 120, 30, (255, 230, 80))

    temp = output.with_name(output.stem + "_silent.mp4")
    writer = cv2.VideoWriter(str(temp), cv2.VideoWriter_fourcc(*"mp4v"), FPS, (W, H))
    if not writer.isOpened():
        raise RuntimeError("Could not create MP4. Reinstall opencv-python.")

    total = int(duration * FPS)
    dt = 1.0 / FPS
    particles: list[dict] = []
    hit_times: list[float] = []
    ko_times: list[float] = []
    winner = None
    last_hit_sfx = -1.0

    for frame_no in range(total):
        sec = frame_no / FPS
        frame = bg.copy()
        alive_balls = [b for b in balls if b["alive"]]

        # Sudden-death damage scale in last 30% of duration so matches finish decisively
        dmg_scale = 1.0 if sec < duration * 0.65 else 1.8

        if sec >= 1.5 and len(alive_balls) > 1:
            for b in alive_balls:
                b["vy"] += 440.0 * dt
                b["x"] += b["vx"] * dt
                b["y"] += b["vy"] * dt
                b["flash"] = max(0.0, b["flash"] - dt * 5.0)
                b["cooldown"] = max(0.0, b["cooldown"] - dt)

                if b["x"] - radius < arena_left + 4:
                    b["x"] = arena_left + 4 + radius
                    b["vx"] = abs(b["vx"]) * 0.98
                elif b["x"] + radius > arena_right - 4:
                    b["x"] = arena_right - 4 - radius
                    b["vx"] = -abs(b["vx"]) * 0.98

                if b["y"] - radius < arena_top + 4:
                    b["y"] = arena_top + 4 + radius
                    b["vy"] = abs(b["vy"]) * 0.92
                elif b["y"] + radius > arena_bottom - 4:
                    b["y"] = arena_bottom - 4 - radius
                    b["vy"] = -max(240.0, abs(b["vy"]) * 0.92)

            # Proper 2D elastic collision + positional separation
            for i in range(len(alive_balls)):
                for j in range(i + 1, len(alive_balls)):
                    a, b = alive_balls[i], alive_balls[j]
                    dx = b["x"] - a["x"]
                    dy = b["y"] - a["y"]
                    dist = math.hypot(dx, dy)
                    min_dist = diameter * 0.96
                    if 0.001 < dist < min_dist:
                        nx, ny = dx / dist, dy / dist
                        overlap = (min_dist - dist) * 0.5
                        a["x"] -= nx * overlap
                        a["y"] -= ny * overlap
                        b["x"] += nx * overlap
                        b["y"] += ny * overlap

                        rvx = b["vx"] - a["vx"]
                        rvy = b["vy"] - a["vy"]
                        vel_along_normal = rvx * nx + rvy * ny
                        if vel_along_normal < 0:
                            restitution = 0.98
                            impulse = -(1.0 + restitution) * vel_along_normal * 0.5
                            a["vx"] -= impulse * nx
                            a["vy"] -= impulse * ny
                            b["vx"] += impulse * nx
                            b["vy"] += impulse * ny

                            if a["cooldown"] <= 0 or b["cooldown"] <= 0:
                                dmg_a = rng.randint(5, 11) * dmg_scale
                                dmg_b = rng.randint(5, 11) * dmg_scale
                                a["hp"] = max(0.0, a["hp"] - dmg_a)
                                b["hp"] = max(0.0, b["hp"] - dmg_b)
                                a["flash"] = 1.0
                                b["flash"] = 1.0
                                a["cooldown"] = 0.14
                                b["cooldown"] = 0.14
                                if sec - last_hit_sfx > 0.07:
                                    hit_times.append(sec)
                                    last_hit_sfx = sec
                                mx, my = (a["x"] + b["x"]) * 0.5, (a["y"] + b["y"]) * 0.5
                                for _ in range(10):
                                    ang = rng.uniform(0, math.tau)
                                    spd = rng.uniform(90, 280)
                                    particles.append({
                                        "x": mx, "y": my,
                                        "vx": math.cos(ang) * spd, "vy": math.sin(ang) * spd,
                                        "life": 0.35, "color": (80, 230, 255),
                                    })

            for b in alive_balls:
                if b["hp"] <= 0:
                    b["alive"] = False
                    ko_times.append(sec)
                    for _ in range(28):
                        ang = rng.uniform(0, math.tau)
                        spd = rng.uniform(120, 420)
                        particles.append({
                            "x": b["x"], "y": b["y"],
                            "vx": math.cos(ang) * spd, "vy": math.sin(ang) * spd,
                            "life": 0.65, "color": (60, 120, 255),
                        })

        alive_balls = [b for b in balls if b["alive"]]
        if len(alive_balls) == 1 and winner is None:
            winner = alive_balls[0]
        elif len(alive_balls) == 0 and winner is None:
            winner = max(balls, key=lambda item: item["hp"])
        elif sec >= duration - 4 and winner is None and alive_balls:
            winner = max(alive_balls, key=lambda item: item["hp"])

        # Update & draw particles
        next_particles = []
        for p in particles:
            p["x"] += p["vx"] * dt
            p["y"] += p["vy"] * dt
            p["life"] -= dt
            if p["life"] > 0:
                cv2.circle(frame, (int(p["x"]), int(p["y"])), 4, p["color"], -1)
                next_particles.append(p)
        particles = next_particles

        # Render alive balls
        for b in alive_balls:
            x, y = int(b["x"]), int(b["y"])
            blend_sprite(frame, b["bgr"], b["alpha"], x, y)
            if b["flash"] > 0.15:
                cv2.circle(frame, (x, y), int(radius), (255, 255, 255), 4)
            draw_text(frame, b["name"].upper(), min(arena_bottom - 38, y + int(radius) + 6), 22, (255, 255, 255), 3, cx=x)
            bar_x = max(arena_left + 8, min(arena_right - 148, x - 70))
            bar_y = max(arena_top + 10, y - int(radius) - 18)
            cv2.rectangle(frame, (bar_x, bar_y), (bar_x + 140, bar_y + 11), (45, 45, 58), -1)
            hp_w = int(140 * max(0.0, min(1.0, b["hp"] / 100.0)))
            bar_col = (60, 230, 100) if b["hp"] > 40 else (50, 170, 255) if b["hp"] > 20 else (60, 60, 255)
            cv2.rectangle(frame, (bar_x, bar_y), (bar_x + hp_w, bar_y + 11), bar_col, -1)

        if sec < 1.5:
            cd = "3... 2... 1... FIGHT!" if sec < 1.1 else "FIGHT!"
            draw_text(frame, cd, 195, 34, (80, 220, 255))
        elif winner is not None and (len(alive_balls) <= 1 or sec >= duration - 4):
            draw_text(frame, f"{winner['name'].upper()} WINS!", 195, 44, (130, 255, 80))
        else:
            draw_text(frame, f"ALIVE: {len(alive_balls)}  |  {int(sec):02d}s", 195, 26, (255, 255, 255))

        writer.write(frame)

    writer.release()
    audio = output.with_suffix(".wav")
    make_music(audio, duration, hit_times, ko_times)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg, "-y", "-i", str(temp), "-i", str(audio),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-shortest", "-movflags", "+faststart", str(output),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg failed: {res.stderr[-600:]}")
    temp.unlink(missing_ok=True)
    audio.unlink(missing_ok=True)
    print(f"\nDONE! Video saved to: {output.resolve()}")


def main() -> None:
    p = argparse.ArgumentParser(description="Create vertical country flag battle Shorts.")
    p.add_argument("--countries", default="IN,US,JP,BR", help="2-6 country codes, e.g. IN,US,JP,BR")
    p.add_argument("--duration", type=int, default=45, help="Video length: 10 to 1800 seconds (30 mins)")
    p.add_argument("--resolution", choices=["720p", "1080p", "4k", "8k", "16k"], default="720p", help="Export resolution (720p, 1080p, 4k, 8k, 16k)")
    p.add_argument("--fps", type=int, choices=[30, 60, 120], default=30, help="Export frame rate (30, 60, 120)")
    p.add_argument("--output", default="CountryFlagsBattle.mp4")
    p.add_argument("--seed", type=int, default=None)
    args = p.parse_args()
    codes = [x.strip().upper() for x in args.countries.split(",") if x.strip()]
    if not 2 <= len(codes) <= 100:
        p.error("Choose between 2 and 100 countries.")
    if any(c not in COUNTRIES for c in codes):
        p.error("Unknown country code. See README for supported codes.")
    if not 10 <= args.duration <= 1800:
        p.error("Duration must be from 10 to 1800 seconds.")
    generate(codes, args.duration, Path(args.output), seed=args.seed, fps=args.fps, resolution=args.resolution)


if __name__ == "__main__":
    main()
