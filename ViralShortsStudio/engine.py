from __future__ import annotations

import math
import random
import subprocess
import wave
from dataclasses import dataclass, field
from pathlib import Path
from typing import Callable

import cv2
import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont

from countries import COUNTRIES, get_flag_image

BASE_W, BASE_H = 720, 1280

THEMES = {
    "cyber_neon": {
        "name": "Cyber Neon",
        "bg_top": (28, 12, 22),
        "bg_bot": (54, 22, 42),
        "grid": (58, 40, 82),
        "border": (220, 110, 255),
        "accent": (255, 210, 70),
        "danger": (70, 70, 255),
    },
    "magma_pit": {
        "name": "Magma Pit",
        "bg_top": (14, 14, 34),
        "bg_bot": (22, 28, 68),
        "grid": (38, 42, 84),
        "border": (60, 130, 255),
        "accent": (80, 220, 255),
        "danger": (40, 90, 255),
    },
    "arctic_ice": {
        "name": "Arctic Ice",
        "bg_top": (38, 22, 12),
        "bg_bot": (68, 46, 20),
        "grid": (82, 62, 34),
        "border": (255, 225, 110),
        "accent": (255, 245, 170),
        "danger": (90, 140, 255),
    },
    "gold_championship": {
        "name": "Gold Arena",
        "bg_top": (18, 20, 24),
        "bg_bot": (34, 34, 42),
        "grid": (56, 54, 42),
        "border": (70, 215, 255),
        "accent": (110, 240, 255),
        "danger": (60, 80, 255),
    },
    "matrix_grid": {
        "name": "Matrix Grid",
        "bg_top": (12, 22, 12),
        "bg_bot": (18, 44, 18),
        "grid": (34, 84, 34),
        "border": (90, 255, 110),
        "accent": (170, 255, 140),
        "danger": (60, 110, 255),
    },
    "synthwave_sunset": {
        "name": "Synthwave Sunset",
        "bg_top": (45, 15, 45),
        "bg_bot": (85, 25, 65),
        "grid": (110, 35, 85),
        "border": (255, 85, 180),
        "accent": (255, 210, 80),
        "danger": (50, 120, 255),
    },
    "toxic_slime": {
        "name": "Toxic Slime",
        "bg_top": (15, 30, 15),
        "bg_bot": (25, 65, 25),
        "grid": (35, 95, 35),
        "border": (80, 255, 80),
        "accent": (255, 240, 60),
        "danger": (255, 50, 50),
    },
    "galactic_void": {
        "name": "Galactic Void",
        "bg_top": (8, 8, 22),
        "bg_bot": (18, 18, 48),
        "grid": (28, 28, 78),
        "border": (130, 110, 255),
        "accent": (80, 220, 255),
        "danger": (255, 60, 140),
    },
    "crimson_dungeon": {
        "name": "Crimson Dungeon",
        "bg_top": (35, 10, 15),
        "bg_bot": (75, 15, 25),
        "grid": (95, 25, 35),
        "border": (255, 60, 60),
        "accent": (255, 180, 50),
        "danger": (50, 120, 255),
    },
    "emerald_forest": {
        "name": "Emerald Forest",
        "bg_top": (10, 30, 20),
        "bg_bot": (20, 60, 40),
        "grid": (30, 90, 60),
        "border": (50, 230, 140),
        "accent": (255, 220, 80),
        "danger": (230, 50, 50),
    },
    "deep_ocean": {
        "name": "Deep Ocean",
        "bg_top": (5, 20, 40),
        "bg_bot": (10, 45, 85),
        "grid": (20, 70, 120),
        "border": (40, 180, 255),
        "accent": (80, 255, 220),
        "danger": (255, 80, 80),
    },
    "hyper_warp": {
        "name": "Hyper Warp",
        "bg_top": (25, 5, 45),
        "bg_bot": (55, 10, 95),
        "grid": (85, 20, 145),
        "border": (180, 60, 255),
        "accent": (255, 240, 80),
        "danger": (60, 220, 255),
    },
    "retro_arcade": {
        "name": "Retro Arcade",
        "bg_top": (20, 20, 20),
        "bg_bot": (40, 40, 40),
        "grid": (70, 70, 70),
        "border": (255, 220, 40),
        "accent": (40, 255, 220),
        "danger": (255, 40, 80),
    },
    "candy_land": {
        "name": "Candy Land",
        "bg_top": (55, 25, 45),
        "bg_bot": (95, 45, 75),
        "grid": (135, 65, 105),
        "border": (255, 140, 200),
        "accent": (255, 240, 120),
        "danger": (80, 180, 255),
    },
    "sakura_bloom": {
        "name": "Sakura Bloom",
        "bg_top": (35, 15, 30),
        "bg_bot": (75, 35, 60),
        "grid": (105, 55, 85),
        "border": (255, 160, 210),
        "accent": (255, 230, 150),
        "danger": (100, 160, 255),
    },
    "midnight_city": {
        "name": "Midnight City",
        "bg_top": (10, 15, 25),
        "bg_bot": (20, 30, 50),
        "grid": (35, 50, 80),
        "border": (60, 160, 255),
        "accent": (255, 210, 60),
        "danger": (255, 60, 100),
    },
    "solar_flare": {
        "name": "Solar Flare",
        "bg_top": (45, 20, 5),
        "bg_bot": (95, 45, 10),
        "grid": (145, 75, 15),
        "border": (255, 140, 30),
        "accent": (255, 240, 80),
        "danger": (50, 140, 255),
    },
    "electric_storm": {
        "name": "Electric Storm",
        "bg_top": (15, 20, 45),
        "bg_bot": (30, 45, 95),
        "grid": (45, 70, 145),
        "border": (100, 200, 255),
        "accent": (255, 255, 100),
        "danger": (255, 80, 180),
    },
    "shadow_realm": {
        "name": "Shadow Realm",
        "bg_top": (5, 5, 8),
        "bg_bot": (15, 15, 22),
        "grid": (28, 28, 38),
        "border": (120, 120, 150),
        "accent": (220, 220, 255),
        "danger": (255, 50, 50),
    },
    "quantum_grid": {
        "name": "Quantum Grid",
        "bg_top": (10, 30, 35),
        "bg_bot": (20, 65, 75),
        "grid": (35, 105, 125),
        "border": (50, 240, 255),
        "accent": (255, 180, 255),
        "danger": (255, 80, 80),
    },
    "rainbow_nebula": {
        "name": "Rainbow Nebula",
        "bg_top": (30, 10, 40),
        "bg_bot": (60, 20, 80),
        "grid": (90, 30, 120),
        "border": (255, 100, 255),
        "accent": (100, 255, 255),
        "danger": (255, 255, 100),
    },
    "steampunk_brass": {
        "name": "Steampunk Brass",
        "bg_top": (35, 25, 15),
        "bg_bot": (75, 55, 25),
        "grid": (115, 85, 35),
        "border": (220, 160, 60),
        "accent": (255, 220, 120),
        "danger": (80, 140, 220),
    },
}

MODES = {
    "arena_battle": "Flag Arena Battle",
    "blade_duel": "Spinning Blade Duel",
    "shrinking_ring": "Shrinking Lava Ring",
    "gauntlet_race": "Obstacle Gauntlet Race",
    "boss_raid": "Giant Titan Boss Raid",
    "grow_eat": "Grow & Eat Snowball",
}

AUDIO_STYLES = {
    "phonk": "Phonk Drive",
    "mega_bass": "Mega 808 Bass Drop",
    "hyper_trap": "Hyper Trap",
    "epic_bass": "Epic Stomp",
    "arcade": "Retro Arcade",
    "cyberpunk": "Cyberpunk Synthwave",
    "dubstep": "Heavy Dubstep Drop",
    "metal": "Heavy Metal Shred",
    "lofi": "Lofi Chill Beats",
    "orchestral": "Cinematic Orchestral War",
    "techno": "Hard Techno Pulse",
    "drift": "Tokyo Drift Beat",
    "phonk_reverb": "Phonk + Slowed Reverb",
    "edm_bounce": "Festival EDM Bounce",
    "none": "SFX Only",
}


@dataclass
class RenderConfig:
    mode: str = "arena_battle"
    countries: list[str] = field(default_factory=lambda: ["IN", "US", "JP", "BR"])
    title: str = "COUNTRY FLAGS BATTLE"
    subtitle: str = "WIN = NEXT ROUND!"
    theme: str = "cyber_neon"
    duration: int = 45
    fps: int = 30
    width: int = 720
    height: int = 1280
    ball_size: int = 165
    gravity: float = 420.0
    speed_mult: float = 1.0
    bounciness: float = 0.96
    start_hp: int = 100
    damage_mult: float = 1.0
    shrinking_zone: bool = False
    powerups: bool = True
    cartoon_eyes: bool = True
    trails: bool = True
    particles: bool = True
    screen_shake: bool = True
    damage_popups: bool = True
    shockwaves: bool = True
    bass_pulse: bool = True
    confetti: bool = True
    tournament_loop: bool = True
    infinity_loop: bool = True
    fighters_per_round: int = 4
    winner_heal_mode: str = "full"
    audio_style: str = "phonk"
    bpm: int = 150
    bass_boost: float = 1.4
    music_vol: float = 0.75
    sfx_vol: float = 0.85
    sfx_enabled: bool = True
    seed: int = 2026


_FONT_CACHE: dict[int, ImageFont.ImageFont] = {}
_TEXT_CACHE: dict[tuple, tuple[np.ndarray, np.ndarray]] = {}


def _font(size: int) -> ImageFont.ImageFont:
    size = max(10, int(size))
    if size in _FONT_CACHE:
        return _FONT_CACHE[size]
    for p in (
        "C:/Windows/Fonts/arialbd.ttf",
        "C:/Windows/Fonts/segoeuib.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ):
        if Path(p).exists():
            f = ImageFont.truetype(p, size)
            _FONT_CACHE[size] = f
            return f
    f = ImageFont.load_default()
    _FONT_CACHE[size] = f
    return f


def _hex_to_bgr(hex_str: str) -> tuple[int, int, int]:
    h = hex_str.lstrip("#")
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return (b, g, r)


def _make_ball_sprite(code: str, diameter: int, cartoon_eyes: bool, is_boss: bool = False) -> tuple[np.ndarray, np.ndarray]:
    diameter = max(24, int(diameter))
    flag = get_flag_image(code)
    canvas = Image.new("RGBA", (diameter, diameter), (24, 24, 34, 255))
    scale = max(diameter / flag.width, diameter / flag.height)
    resized = flag.resize(
        (max(1, int(flag.width * scale)), max(1, int(flag.height * scale))),
        Image.Resampling.LANCZOS,
    )
    canvas.alpha_composite(resized, ((diameter - resized.width) // 2, (diameter - resized.height) // 2))

    mask = Image.new("L", (diameter, diameter), 0)
    ImageDraw.Draw(mask).ellipse((2, 2, diameter - 3, diameter - 3), fill=255)
    canvas.putalpha(mask)

    d = ImageDraw.Draw(canvas)
    outline_col = (255, 208, 60, 255) if is_boss else (14, 14, 24, 255)
    outline_w = max(4, diameter // 26) if is_boss else max(3, diameter // 34)
    d.ellipse((3, 3, diameter - 4, diameter - 4), outline=outline_col, width=outline_w)

    if cartoon_eyes:
        eye_y = int(diameter * 0.42)
        for ex in (int(diameter * 0.37), int(diameter * 0.63)):
            ew = max(4, int(diameter * 0.068))
            eh = max(5, int(diameter * 0.095))
            d.ellipse((ex - ew, eye_y - eh, ex + ew, eye_y + eh), fill=(255, 255, 255, 255), outline=(0, 0, 0, 255), width=max(2, diameter // 55))
            pw = max(2, int(diameter * 0.032))
            ph = max(2, int(diameter * 0.044))
            d.ellipse((ex - pw, eye_y - ph, ex + pw, eye_y + ph), fill=(15, 15, 20, 255))

    rgba = np.array(canvas, dtype=np.uint8)
    bgr = cv2.cvtColor(rgba[:, :, :3], cv2.COLOR_RGB2BGR)
    alpha = rgba[:, :, 3:4].astype(np.float32) / 255.0
    return bgr, alpha


def _blend_sprite(frame: np.ndarray, bgr: np.ndarray, alpha: np.ndarray, cx: int, cy: int) -> None:
    h, w = bgr.shape[:2]
    x1, y1 = cx - w // 2, cy - h // 2
    x2, y2 = x1 + w, y1 + h
    fx1, fy1 = max(0, x1), max(0, y1)
    fx2, fy2 = min(frame.shape[1], x2), min(frame.shape[0], y2)
    if fx1 >= fx2 or fy1 >= fy2:
        return
    sx1, sy1 = fx1 - x1, fy1 - y1
    sx2, sy2 = sx1 + (fx2 - fx1), sy1 + (fy2 - fy1)

    a_sub = alpha[sy1:sy2, sx1:sx2]
    a_int = (a_sub * 256.0).astype(np.uint16) if a_sub.dtype != np.uint16 else a_sub
    roi = frame[fy1:fy2, fx1:fx2].astype(np.uint16)
    src = bgr[sy1:sy2, sx1:sx2].astype(np.uint16)
    frame[fy1:fy2, fx1:fx2] = ((src * a_int + roi * (256 - a_int)) >> 8).astype(np.uint8)


def _render_text_patch(text: str, size: int, color_rgb: tuple[int, int, int], stroke: int) -> tuple[np.ndarray, np.ndarray]:
    key = (text, size, color_rgb, stroke)
    if key in _TEXT_CACHE:
        return _TEXT_CACHE[key]
    f = _font(size)
    dummy = Image.new("RGBA", (8, 8), (0, 0, 0, 0))
    box = ImageDraw.Draw(dummy).textbbox((0, 0), text, font=f, stroke_width=stroke)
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
    if len(_TEXT_CACHE) > 512:
        _TEXT_CACHE.clear()
    _TEXT_CACHE[key] = (bgr, alpha)
    return bgr, alpha


def _draw_text(
    frame: np.ndarray,
    text: str,
    cy: int,
    size: int,
    color_bgr: tuple[int, int, int] = (255, 255, 255),
    stroke: int = 4,
    cx: int | None = None,
) -> None:
    if not text:
        return
    W = frame.shape[1]
    bgr, alpha = _render_text_patch(text, size, (color_bgr[2], color_bgr[1], color_bgr[0]), stroke)
    tw = bgr.shape[1]
    px = W // 2 if cx is None else cx
    px = max(tw // 2 + 6, min(W - tw // 2 - 6, px))
    _blend_sprite(frame, bgr, alpha, px, cy)


def _synthesize_audio(
    out_wav: Path,
    duration: float,
    cfg: RenderConfig,
    sfx_events: list[tuple[float, str]],
) -> None:
    sr = 44100
    n = int(sr * duration)
    music = np.zeros(n, dtype=np.float32)
    sfx = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(cfg.seed + 99)
    beat = 60.0 / max(80, min(200, cfg.bpm))
    bass_gain = max(0.3, min(2.6, cfg.bass_boost))

    if cfg.audio_style != "none" and cfg.music_vol > 0.01:
        if cfg.audio_style == "mega_bass":
            notes = [41.2, 41.2, 49.0, 36.7, 41.2, 55.0, 49.0, 36.7]
            for k, start in enumerate(np.arange(0, duration, beat)):
                i = int(start * sr)
                l_k = min(int(0.34 * sr), n - i)
                if l_k > 0:
                    tt = np.arange(l_k) / sr
                    sweep = 110 - 74 * np.minimum(tt / 0.16, 1)
                    music[i:i + l_k] += 0.72 * bass_gain * np.tanh(np.sin(2 * np.pi * sweep * tt) * 2.1) * np.exp(-tt * 9.5)
                if k % 4 in (1, 3):
                    l_s = min(int(0.14 * sr), n - i)
                    if l_s > 0:
                        tt = np.arange(l_s) / sr
                        music[i:i + l_s] += 0.25 * rng.normal(0, 1, l_s).astype(np.float32) * np.exp(-tt * 24)
                l_b = min(int(beat * 0.94 * sr), n - i)
                if l_b > 0:
                    tt = np.arange(l_b) / sr
                    f = notes[k % len(notes)]
                    sub = np.sin(2 * np.pi * f * tt) + 0.45 * np.sin(4 * np.pi * f * tt)
                    music[i:i + l_b] += 0.28 * bass_gain * np.tanh(sub * 2.8) * np.exp(-tt * 1.1)
            for start in np.arange(0, duration, beat / 4):
                i = int(start * sr)
                l_h = min(int(0.025 * sr), n - i)
                if l_h > 0:
                    tt = np.arange(l_h) / sr
                    music[i:i + l_h] += 0.055 * rng.normal(0, 1, l_h).astype(np.float32) * np.exp(-tt * 115)

        elif cfg.audio_style == "phonk":
            notes = [55.0, 55.0, 65.4, 49.0, 55.0, 73.4, 65.4, 49.0]
            cowbell = [261.6, 311.1, 392.0, 311.1]
            for k, start in enumerate(np.arange(0, duration, beat)):
                i = int(start * sr)
                l_k = min(int(0.24 * sr), n - i)
                if l_k > 0:
                    tt = np.arange(l_k) / sr
                    music[i:i + l_k] += 0.62 * bass_gain * np.sin(2 * np.pi * (95 - 58 * np.minimum(tt / 0.22, 1)) * tt) * np.exp(-tt * 17)
                if k % 4 in (1, 3):
                    l_s = min(int(0.13 * sr), n - i)
                    if l_s > 0:
                        tt = np.arange(l_s) / sr
                        music[i:i + l_s] += 0.22 * rng.normal(0, 1, l_s).astype(np.float32) * np.exp(-tt * 28)
                l_b = min(int(beat * 0.88 * sr), n - i)
                if l_b > 0:
                    tt = np.arange(l_b) / sr
                    f = notes[k % len(notes)]
                    music[i:i + l_b] += 0.20 * bass_gain * np.tanh((np.sin(2 * np.pi * f * tt) + 0.4 * np.sin(4 * np.pi * f * tt)) * 2.5) * np.exp(-tt * 1.4)
            for k, start in enumerate(np.arange(0, duration, beat / 2)):
                i = int(start * sr)
                l_h = min(int(0.035 * sr), n - i)
                if l_h > 0:
                    tt = np.arange(l_h) / sr
                    music[i:i + l_h] += 0.06 * rng.normal(0, 1, l_h).astype(np.float32) * np.exp(-tt * 95)
                if k % 2 == 1:
                    l_c = min(int(0.08 * sr), n - i)
                    if l_c > 0:
                        tt = np.arange(l_c) / sr
                        f = cowbell[(k // 2) % len(cowbell)] * 2
                        music[i:i + l_c] += 0.09 * np.sign(np.sin(2 * np.pi * f * tt)) * np.exp(-tt * 34)

        elif cfg.audio_style == "hyper_trap":
            notes = [65.4, 65.4, 77.8, 58.3, 65.4, 87.3, 77.8, 49.0]
            for k, start in enumerate(np.arange(0, duration, beat)):
                i = int(start * sr)
                l_k = min(int(0.26 * sr), n - i)
                if l_k > 0:
                    tt = np.arange(l_k) / sr
                    music[i:i + l_k] += 0.65 * bass_gain * np.sin(2 * np.pi * (120 - 80 * np.minimum(tt / 0.14, 1)) * tt) * np.exp(-tt * 12)
                if k % 4 == 2:
                    l_s = min(int(0.15 * sr), n - i)
                    if l_s > 0:
                        tt = np.arange(l_s) / sr
                        music[i:i + l_s] += 0.28 * rng.normal(0, 1, l_s).astype(np.float32) * np.exp(-tt * 22)
                l_b = min(int(beat * 0.9 * sr), n - i)
                if l_b > 0:
                    tt = np.arange(l_b) / sr
                    f = notes[k % len(notes)]
                    music[i:i + l_b] += 0.22 * bass_gain * np.tanh(np.sin(2 * np.pi * f * tt) * 2.2) * np.exp(-tt * 1.1)
            for k, start in enumerate(np.arange(0, duration, beat / 4)):
                i = int(start * sr)
                l_h = min(int(0.028 * sr), n - i)
                if l_h > 0:
                    tt = np.arange(l_h) / sr
                    music[i:i + l_h] += (0.075 if k % 2 == 0 else 0.04) * rng.normal(0, 1, l_h).astype(np.float32) * np.exp(-tt * 110)

        elif cfg.audio_style == "epic_bass":
            notes = [49.0, 49.0, 58.3, 43.7]
            for k, start in enumerate(np.arange(0, duration, beat * 2)):
                i = int(start * sr)
                l_k = min(int(0.4 * sr), n - i)
                if l_k > 0:
                    tt = np.arange(l_k) / sr
                    music[i:i + l_k] += 0.70 * bass_gain * np.sin(2 * np.pi * (85 - 50 * np.minimum(tt / 0.25, 1)) * tt) * np.exp(-tt * 8)
                l_b = min(int(beat * 1.85 * sr), n - i)
                if l_b > 0:
                    tt = np.arange(l_b) / sr
                    f = notes[k % len(notes)]
                    saw = 2.0 * ((f * tt) % 1.0) - 1.0
                    music[i:i + l_b] += 0.16 * bass_gain * (np.sin(2 * np.pi * f * tt) + 0.35 * saw) * np.exp(-tt * 0.8)

        elif cfg.audio_style == "arcade":
            arp = [261.6, 329.6, 392.0, 523.3, 392.0, 329.6, 293.7, 349.2]
            for k, start in enumerate(np.arange(0, duration, beat / 2)):
                i = int(start * sr)
                l_a = min(int(beat * 0.42 * sr), n - i)
                if l_a > 0:
                    tt = np.arange(l_a) / sr
                    f = arp[k % len(arp)]
                    sq = np.sign(np.sin(2 * np.pi * f * tt))
                    music[i:i + l_a] += 0.14 * sq * np.exp(-tt * 8)
                if k % 2 == 0:
                    l_k = min(int(0.12 * sr), n - i)
                    if l_k > 0:
                        tt = np.arange(l_k) / sr
                        music[i:i + l_k] += 0.50 * bass_gain * np.sin(2 * np.pi * (140 - 90 * tt / 0.12) * tt) * np.exp(-tt * 24)
        else:
            # Universal procedural synth for all extra audio styles (cyberpunk, dubstep, metal, lofi, orchestral, techno, drift, etc.)
            base_f = 43.6 if cfg.audio_style in ("dubstep", "metal", "techno") else 55.0
            scale = [base_f, base_f * 1.25, base_f * 1.33, base_f * 1.5, base_f * 1.75]
            for k, start in enumerate(np.arange(0, duration, beat)):
                i = int(start * sr)
                l_k = min(int(0.3 * sr), n - i)
                if l_k > 0:
                    tt = np.arange(l_k) / sr
                    f_kick = scale[k % len(scale)]
                    music[i:i + l_k] += 0.65 * bass_gain * np.tanh(np.sin(2 * np.pi * f_kick * tt) * 2.5) * np.exp(-tt * 10)

    if cfg.sfx_enabled and cfg.sfx_vol > 0.01:
        for t_ev, kind in sfx_events:
            i = int(t_ev * sr)
            if i < 0 or i >= n:
                continue
            if kind == "beep":
                ln = min(int(0.11 * sr), n - i)
                tt = np.arange(ln) / sr
                sfx[i:i + ln] += 0.32 * np.sin(2 * np.pi * 660 * tt) * np.exp(-tt * 18)
            elif kind == "go":
                ln = min(int(0.22 * sr), n - i)
                tt = np.arange(ln) / sr
                sfx[i:i + ln] += 0.40 * np.sin(2 * np.pi * 988 * tt) * np.exp(-tt * 10)
            elif kind == "hit":
                ln = min(int(0.08 * sr), n - i)
                tt = np.arange(ln) / sr
                sfx[i:i + ln] += 0.42 * np.sin(2 * np.pi * (240 - 170 * tt / 0.08) * tt) * np.exp(-tt * 38)
            elif kind == "blade":
                ln = min(int(0.12 * sr), n - i)
                tt = np.arange(ln) / sr
                sfx[i:i + ln] += (0.28 * np.sin(2 * np.pi * 1320 * tt) + 0.16 * np.sin(2 * np.pi * 1980 * tt)) * np.exp(-tt * 26)
            elif kind == "orb":
                ln = min(int(0.16 * sr), n - i)
                tt = np.arange(ln) / sr
                sfx[i:i + ln] += 0.34 * np.sin(2 * np.pi * (520 + 480 * tt / 0.16) * tt) * np.exp(-tt * 14)
            elif kind == "ko":
                ln = min(int(0.36 * sr), n - i)
                tt = np.arange(ln) / sr
                boom = np.sin(2 * np.pi * (160 - 120 * tt / 0.36) * tt) * np.exp(-tt * 7)
                noise = rng.normal(0, 1, ln).astype(np.float32) * np.exp(-tt * 12)
                sfx[i:i + ln] += 0.55 * boom + 0.25 * noise
            elif kind == "win":
                ln = min(int(0.65 * sr), n - i)
                tt = np.arange(ln) / sr
                chord = (
                    np.sin(2 * np.pi * 523.25 * tt)
                    + np.sin(2 * np.pi * 659.25 * tt)
                    + np.sin(2 * np.pi * 783.99 * tt)
                ) / 3.0
                sfx[i:i + ln] += 0.45 * chord * np.exp(-tt * 3.5)

    mix = np.tanh((music * cfg.music_vol + sfx * cfg.sfx_vol) * 1.25)
    pcm = (mix * 0.84 * 32767).astype(np.int16)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def render_short(
    cfg: RenderConfig,
    output_path: Path,
    progress_cb: Callable[[int, int, str], None] | None = None,
) -> dict:
    output_path.parent.mkdir(parents=True, exist_ok=True)
    W, H = cfg.width, cfg.height
    S = W / BASE_W
    FPS = cfg.fps
    dt = 1.0 / FPS
    total_frames = int(cfg.duration * FPS)
    rng = random.Random(cfg.seed)
    theme = THEMES.get(cfg.theme, THEMES["cyber_neon"])

    arena_left = int(28 * S)
    arena_right = W - int(28 * S)
    arena_top = int(255 * S)
    arena_bottom = H - int(90 * S)
    arena_cx = (arena_left + arena_right) * 0.5
    arena_cy = (arena_top + arena_bottom) * 0.5

    # Pre-build static arena backdrop
    bg = np.zeros((H, W, 3), dtype=np.uint8)
    t_vals = np.arange(H, dtype=np.float32) / H
    for c in range(3):
        bg[:, :, c] = (theme["bg_top"][c] + (theme["bg_bot"][c] - theme["bg_top"][c]) * t_vals)[:, None].astype(np.uint8)
    step = max(20, int(60 * S))
    for x in range(arena_left, arena_right, step):
        cv2.line(bg, (x, arena_top), (x, arena_bottom), theme["grid"], 1)
    for y in range(arena_top, arena_bottom, step):
        cv2.line(bg, (arena_left, y), (arena_right, y), theme["grid"], 1)
    cv2.rectangle(bg, (arena_left, arena_top), (arena_right, arena_bottom), theme["border"], max(2, int(3 * S)))
    _draw_text(bg, cfg.title[:32].upper(), int(54 * S), int(40 * S), (255, 255, 255), max(2, int(4 * S)))
    _draw_text(bg, cfg.subtitle[:38].upper(), int(118 * S), int(26 * S), theme["accent"], max(2, int(3 * S)))

    # Unlimited countries list (supports all 40+ countries!)
    codes = [c.upper() for c in cfg.countries if c.upper() in COUNTRIES]
    if len(codes) < 2:
        codes = ["IN", "US"]

    per_round = max(2, min(12, cfg.fighters_per_round))
    sprite_cache: dict[tuple[str, int, bool], tuple[np.ndarray, np.ndarray]] = {}

    def get_sprite(code: str, diam: int, is_boss: bool) -> tuple[np.ndarray, np.ndarray]:
        q_diam = max(24, int(round(diam / 6.0) * 6))
        key = (code, q_diam, is_boss)
        if key not in sprite_cache:
            sprite_cache[key] = _make_ball_sprite(code, q_diam, cfg.cartoon_eyes, is_boss)
        return sprite_cache[key]

    def spawn_fighter(code: str, idx: int, total_n: int, wins: int = 0, carry_hp: float | None = None) -> dict:
        is_boss = cfg.mode == "boss_raid" and idx == 0
        auto_scale = 1.0 if total_n <= 6 else min(1.0, (6.0 / total_n) ** 0.42)
        base_d = cfg.ball_size * S * auto_scale * (1.42 if is_boss else 0.92 if cfg.mode == "boss_raid" else 1.0)
        if cfg.mode == "gauntlet_race":
            base_d *= 0.72
        rad = max(16.0 * S, base_d * 0.5)
        hp_max = float(cfg.start_hp * (3.0 if is_boss else 1.0))
        if carry_hp is None or cfg.winner_heal_mode == "full":
            hp_val = hp_max
        elif cfg.winner_heal_mode == "half":
            hp_val = min(hp_max, max(hp_max * 0.35, carry_hp + hp_max * 0.5))
        else:
            hp_val = max(hp_max * 0.25, carry_hp)

        if cfg.mode == "gauntlet_race":
            fx = arena_left + 70 * S + idx * ((arena_right - arena_left - 140 * S) / max(1, total_n - 1))
            fy = arena_top + rad + 20 * S
        else:
            ang = idx * (math.tau / max(1, total_n)) + rng.uniform(-0.25, 0.25)
            dist_r = rng.uniform(70 * S, 185 * S)
            fx = max(arena_left + rad + 12, min(arena_right - rad - 12, arena_cx + math.cos(ang) * dist_r))
            fy = max(arena_top + rad + 20, min(arena_bottom - rad - 20, arena_cy + math.sin(ang) * dist_r))

        spd = rng.uniform(220, 330) * S * cfg.speed_mult
        v_ang = rng.uniform(0, math.tau)
        return {
            "idx": idx,
            "code": code,
            "name": COUNTRIES[code]["name"],
            "color": _hex_to_bgr(COUNTRIES[code]["color"]),
            "x": fx,
            "y": fy,
            "vx": math.cos(v_ang) * spd,
            "vy": math.sin(v_ang) * spd,
            "radius": rad,
            "mass": (rad / 60.0) ** 2,
            "hp": hp_val,
            "max_hp": hp_max,
            "alive": True,
            "is_boss": is_boss,
            "wins": wins,
            "blade_angle": rng.uniform(0, math.tau),
            "rage_timer": 0.0,
            "speed_timer": 0.0,
            "flash": 0.0,
            "cooldown": 0.0,
            "kills": 0,
            "dmg_dealt": 0.0,
            "trail": [],
        }

    challenger_queue: list[str] = []
    if cfg.tournament_loop:
        first_batch = codes[:per_round]
        challenger_queue = codes[per_round:]
        est_rounds = 1 + math.ceil(max(0, len(challenger_queue)) / max(1, per_round - 1))
        if cfg.infinity_loop or len(codes) <= per_round:
            est_rounds = max(est_rounds, max(2, int(cfg.duration // 10)))
    else:
        first_batch = codes
        est_rounds = 1

    round_num = 1
    round_start_sec = 0.0
    round_pause_until = 1.5
    round_budget = max(4.2, (cfg.duration - 3.5) / max(1, est_rounds))
    fighters = [spawn_fighter(c, i, len(first_batch)) for i, c in enumerate(first_batch)]
    grand_champion: dict | None = None
    win_streak_map: dict[str, int] = {}

    bumpers = []
    bars = []
    if cfg.mode == "gauntlet_race":
        for row in range(3):
            by = arena_top + (row + 1) * (arena_bottom - arena_top) * 0.22
            cols = 4 if row % 2 == 0 else 3
            for col in range(cols):
                bx = arena_left + (col + 0.8 + (0.4 if row % 2 == 1 else 0.0)) * (arena_right - arena_left) / (cols + 0.6)
                bumpers.append({"x": bx, "y": by, "r": 24 * S})
        bars = [
            {"cx": arena_cx - 120 * S, "cy": arena_top + 280 * S, "len": 115 * S, "ang": 0.0, "spd": 2.1},
            {"cx": arena_cx + 120 * S, "cy": arena_top + 520 * S, "len": 125 * S, "ang": 1.2, "spd": -2.4},
            {"cx": arena_cx, "cy": arena_top + 740 * S, "len": 140 * S, "ang": 0.5, "spd": 2.8},
        ]

    orbs: list[dict] = []
    particles: list[dict] = []
    shockwaves: list[dict] = []
    confetti_list: list[dict] = []
    popups: list[dict] = []
    sfx_events: list[tuple[float, str]] = [(0.1, "beep"), (0.6, "beep"), (1.1, "beep"), (1.5, "go")]
    winner = None
    win_time = None
    shake_mag = 0.0
    last_hit_sfx = -1.0
    orb_timer = 1.6

    temp_mp4 = output_path.with_name("temp_render_" + output_path.name)
    writer = cv2.VideoWriter(str(temp_mp4), cv2.VideoWriter_fourcc(*"mp4v"), FPS, (W, H))
    if not writer.isOpened():
        raise RuntimeError("OpenCV VideoWriter failed to initialize MP4 encoder.")

    max_ring_r = min((arena_right - arena_left) * 0.49, (arena_bottom - arena_top) * 0.49)
    min_ring_r = 95 * S
    beat_sec = 60.0 / max(80, min(200, cfg.bpm))

    for frame_no in range(total_frames):
        sec = frame_no / FPS
        frame = bg.copy()
        alive_list = [f for f in fighters if f["alive"]]

        # Beat-synced Bass Pulse glow on arena border
        beat_phase = (sec % beat_sec) / beat_sec
        pulse_val = max(0.0, 1.0 - beat_phase * 3.8)
        if cfg.bass_pulse and cfg.audio_style != "none" and pulse_val > 0.05:
            thick = max(3, int((3 + 7 * pulse_val * min(1.8, cfg.bass_boost)) * S))
            cv2.rectangle(frame, (arena_left, arena_top), (arena_right, arena_bottom), theme["accent"], thick)

        ring_active = (cfg.mode == "shrinking_ring" or cfg.shrinking_zone) and cfg.mode != "gauntlet_race"
        round_elapsed = max(0.0, sec - round_start_sec)
        ring_progress = max(0.0, min(1.0, (round_elapsed - 1.2) / max(3.0, round_budget - 1.5)))
        ring_r = max_ring_r - (max_ring_r - min_ring_r) * ring_progress

        if ring_active:
            cv2.circle(frame, (int(arena_cx), int(arena_cy)), int(ring_r), theme["danger"], max(3, int(4 * S)))
            cv2.circle(frame, (int(arena_cx), int(arena_cy)), int(ring_r + 6 * S), theme["accent"], 1)

        finish_y = arena_bottom - 48 * S
        if cfg.mode == "gauntlet_race":
            cv2.rectangle(frame, (arena_left + int(10 * S), int(finish_y)), (arena_right - int(10 * S), arena_bottom - int(8 * S)), (40, 210, 90), -1)
            _draw_text(frame, "FINISH PORTAL", int((finish_y + arena_bottom - 8 * S) * 0.5), int(22 * S), (255, 255, 255), 3)

        if sec >= round_pause_until and winner is None and grand_champion is None and (cfg.powerups or cfg.mode == "grow_eat"):
            orb_timer -= dt
            max_orbs = 6 if cfg.mode == "grow_eat" else 3
            if orb_timer <= 0 and len(orbs) < max_orbs:
                orb_timer = 1.1 if cfg.mode == "grow_eat" else 2.8
                kind = "grow" if cfg.mode == "grow_eat" else rng.choice(["heal", "rage", "speed"])
                orbs.append({
                    "x": rng.uniform(arena_left + 55 * S, arena_right - 55 * S),
                    "y": rng.uniform(arena_top + 65 * S, arena_bottom - 65 * S),
                    "r": 16 * S,
                    "kind": kind,
                })

        round_speed_scale = max(1.0, 9.5 / max(3.2, round_budget)) if cfg.tournament_loop else 1.0
        sudden_death = round_elapsed > round_budget * 0.68
        dmg_ramp = (1.85 if sudden_death else 1.0) * cfg.damage_mult * round_speed_scale

        if sec >= round_pause_until and winner is None and grand_champion is None:
            for f in alive_list:
                f["flash"] = max(0.0, f["flash"] - dt * 5.0)
                f["cooldown"] = max(0.0, f["cooldown"] - dt)
                f["rage_timer"] = max(0.0, f["rage_timer"] - dt)
                f["speed_timer"] = max(0.0, f["speed_timer"] - dt)
                f["blade_angle"] += 5.5 * dt

                spd_boost = 1.38 if f["speed_timer"] > 0 else 1.0
                g_val = cfg.gravity * S * (1.25 if cfg.mode == "gauntlet_race" else 1.0)
                f["vy"] += g_val * dt
                f["x"] += f["vx"] * spd_boost * dt
                f["y"] += f["vy"] * spd_boost * dt

                cur_spd = math.hypot(f["vx"], f["vy"])
                min_spd = 175 * S * cfg.speed_mult
                max_spd = 580 * S * cfg.speed_mult
                if cur_spd > 1e-3 and cur_spd < min_spd:
                    sv = min_spd / cur_spd
                    f["vx"] *= sv
                    f["vy"] *= sv
                elif cur_spd > max_spd:
                    sv = max_spd / cur_spd
                    f["vx"] *= sv
                    f["vy"] *= sv

                rad = f["radius"]
                if f["x"] - rad < arena_left + 4:
                    f["x"] = arena_left + 4 + rad
                    f["vx"] = abs(f["vx"]) * cfg.bounciness
                elif f["x"] + rad > arena_right - 4:
                    f["x"] = arena_right - 4 - rad
                    f["vx"] = -abs(f["vx"]) * cfg.bounciness

                if f["y"] - rad < arena_top + 4:
                    f["y"] = arena_top + 4 + rad
                    f["vy"] = abs(f["vy"]) * cfg.bounciness
                elif f["y"] + rad > arena_bottom - 4:
                    f["y"] = arena_bottom - 4 - rad
                    f["vy"] = -max(180 * S, abs(f["vy"]) * cfg.bounciness)

                if cfg.trails:
                    f["trail"].append((int(f["x"]), int(f["y"])))
                    if len(f["trail"]) > 10:
                        f["trail"].pop(0)

                if ring_active:
                    d_center = math.hypot(f["x"] - arena_cx, f["y"] - arena_cy)
                    if d_center + rad * 0.35 > ring_r:
                        f["hp"] = max(0.0, f["hp"] - 20.0 * dmg_ramp * dt)
                        if cfg.particles and rng.random() < 0.35:
                            particles.append({
                                "x": f["x"], "y": f["y"],
                                "vx": rng.uniform(-70, 70) * S, "vy": rng.uniform(-140, -40) * S,
                                "life": 0.3, "color": theme["danger"], "r": 4 * S,
                            })

                if cfg.mode == "gauntlet_race":
                    for bmp in bumpers:
                        dx, dy = f["x"] - bmp["x"], f["y"] - bmp["y"]
                        dist = math.hypot(dx, dy)
                        md = rad + bmp["r"]
                        if 0.01 < dist < md:
                            nx, ny = dx / dist, dy / dist
                            f["x"] = bmp["x"] + nx * md
                            f["y"] = bmp["y"] + ny * md
                            dot = f["vx"] * nx + f["vy"] * ny
                            if dot < 0:
                                f["vx"] -= 2.05 * dot * nx
                                f["vy"] -= 2.05 * dot * ny
                    if f["y"] + rad >= finish_y and winner is None:
                        winner = f

            if cfg.mode == "gauntlet_race":
                for bar in bars:
                    bar["ang"] += bar["spd"] * dt
                    x1 = bar["cx"] - math.cos(bar["ang"]) * bar["len"]
                    y1 = bar["cy"] - math.sin(bar["ang"]) * bar["len"]
                    x2 = bar["cx"] + math.cos(bar["ang"]) * bar["len"]
                    y2 = bar["cy"] + math.sin(bar["ang"]) * bar["len"]
                    abx, aby = x2 - x1, y2 - y1
                    ab_len2 = abx * abx + aby * aby + 1e-6
                    for f in alive_list:
                        t_proj = max(0.0, min(1.0, ((f["x"] - x1) * abx + (f["y"] - y1) * aby) / ab_len2))
                        px, py = x1 + t_proj * abx, y1 + t_proj * aby
                        dx, dy = f["x"] - px, f["y"] - py
                        dist = math.hypot(dx, dy)
                        if 0.01 < dist < f["radius"] + 8 * S:
                            nx, ny = dx / dist, dy / dist
                            f["x"] = px + nx * (f["radius"] + 8 * S)
                            f["y"] = py + ny * (f["radius"] + 8 * S)
                            dot = f["vx"] * nx + f["vy"] * ny
                            if dot < 0:
                                f["vx"] -= 1.9 * dot * nx
                                f["vy"] -= 1.9 * dot * ny

            kept_orbs = []
            for orb in orbs:
                picked = False
                for f in alive_list:
                    if math.hypot(f["x"] - orb["x"], f["y"] - orb["y"]) < f["radius"] + orb["r"]:
                        picked = True
                        sfx_events.append((sec, "orb"))
                        if orb["kind"] == "heal":
                            f["hp"] = min(f["max_hp"], f["hp"] + 25)
                            lbl, pcol = "+25 HP", (80, 255, 130)
                        elif orb["kind"] == "rage":
                            f["rage_timer"] = 5.0
                            lbl, pcol = "RAGE 2X!", (80, 120, 255)
                        elif orb["kind"] == "speed":
                            f["speed_timer"] = 5.0
                            lbl, pcol = "TURBO!", (255, 230, 80)
                        else:
                            f["radius"] = min(145 * S, f["radius"] + 6.5 * S)
                            f["mass"] = (f["radius"] / (60.0 * S)) ** 2
                            f["hp"] = min(f["max_hp"] * 1.4, f["hp"] + 12)
                            lbl, pcol = "+SIZE!", (120, 255, 220)
                        if cfg.damage_popups:
                            popups.append({"x": f["x"], "y": f["y"] - f["radius"], "text": lbl, "color": pcol, "life": 0.75})
                        break
                if not picked:
                    kept_orbs.append(orb)
            orbs = kept_orbs

            for i in range(len(alive_list)):
                for j in range(i + 1, len(alive_list)):
                    a, b = alive_list[i], alive_list[j]
                    dx, dy = b["x"] - a["x"], b["y"] - a["y"]
                    dist = math.hypot(dx, dy)
                    min_dist = a["radius"] + b["radius"]
                    if 0.001 < dist < min_dist:
                        nx, ny = dx / dist, dy / dist
                        overlap = (min_dist - dist) * 0.5
                        a["x"] -= nx * overlap
                        a["y"] -= ny * overlap
                        b["x"] += nx * overlap
                        b["y"] += ny * overlap

                        rvx, rvy = b["vx"] - a["vx"], b["vy"] - a["vy"]
                        vel_n = rvx * nx + rvy * ny
                        if vel_n < 0:
                            inv_ma = 1.0 / a["mass"]
                            inv_mb = 1.0 / b["mass"]
                            j_imp = -(1.0 + min(1.08, cfg.bounciness)) * vel_n / (inv_ma + inv_mb)
                            a["vx"] -= j_imp * inv_ma * nx
                            a["vy"] -= j_imp * inv_ma * ny
                            b["vx"] += j_imp * inv_mb * nx
                            b["vy"] += j_imp * inv_mb * ny

                            if cfg.mode != "gauntlet_race" and (a["cooldown"] <= 0 or b["cooldown"] <= 0):
                                base_a = rng.randint(5, 11) * dmg_ramp * (1.8 if b["rage_timer"] > 0 else 1.0)
                                base_b = rng.randint(5, 11) * dmg_ramp * (1.8 if a["rage_timer"] > 0 else 1.0)
                                if cfg.mode == "grow_eat":
                                    base_a *= max(0.6, b["radius"] / max(1.0, a["radius"]))
                                    base_b *= max(0.6, a["radius"] / max(1.0, b["radius"]))
                                if cfg.mode == "blade_duel":
                                    base_a *= 1.35
                                    base_b *= 1.35

                                a["hp"] = max(0.0, a["hp"] - base_a)
                                b["hp"] = max(0.0, b["hp"] - base_b)
                                a["dmg_dealt"] += base_b
                                b["dmg_dealt"] += base_a
                                a["flash"] = 1.0
                                b["flash"] = 1.0
                                a["cooldown"] = 0.14
                                b["cooldown"] = 0.14
                                if cfg.screen_shake:
                                    shake_mag = max(shake_mag, 5.0 * S)
                                if sec - last_hit_sfx > 0.07:
                                    sfx_events.append((sec, "blade" if cfg.mode == "blade_duel" else "hit"))
                                    last_hit_sfx = sec
                                mx, my = (a["x"] + b["x"]) * 0.5, (a["y"] + b["y"]) * 0.5
                                if cfg.shockwaves:
                                    shockwaves.append({"x": mx, "y": my, "r": 12 * S, "max_r": 95 * S, "life": 0.28, "color": theme["accent"]})
                                if cfg.damage_popups:
                                    popups.append({"x": a["x"], "y": a["y"] - a["radius"], "text": f"-{int(base_a)}", "color": (100, 120, 255), "life": 0.55})
                                    popups.append({"x": b["x"], "y": b["y"] - b["radius"], "text": f"-{int(base_b)}", "color": (100, 120, 255), "life": 0.55})
                                if cfg.particles:
                                    for _ in range(10):
                                        ang = rng.uniform(0, math.tau)
                                        spd = rng.uniform(100, 300) * S
                                        particles.append({
                                            "x": mx, "y": my,
                                            "vx": math.cos(ang) * spd, "vy": math.sin(ang) * spd,
                                            "life": 0.35, "color": theme["accent"], "r": 3.5 * S,
                                        })
                                if a["hp"] <= 0 and a["alive"]:
                                    b["kills"] += 1
                                if b["hp"] <= 0 and b["alive"]:
                                    a["kills"] += 1

            if cfg.mode == "blade_duel":
                for attacker in alive_list:
                    bx = attacker["x"] + math.cos(attacker["blade_angle"]) * (attacker["radius"] + 26 * S)
                    by = attacker["y"] + math.sin(attacker["blade_angle"]) * (attacker["radius"] + 26 * S)
                    for target in alive_list:
                        if target is attacker or target["cooldown"] > 0:
                            continue
                        if math.hypot(target["x"] - bx, target["y"] - by) < target["radius"] + 16 * S:
                            bdmg = rng.randint(8, 15) * dmg_ramp * (1.8 if attacker["rage_timer"] > 0 else 1.0)
                            target["hp"] = max(0.0, target["hp"] - bdmg)
                            attacker["dmg_dealt"] += bdmg
                            target["flash"] = 1.0
                            target["cooldown"] = 0.22
                            if target["hp"] <= 0:
                                attacker["kills"] += 1
                            if sec - last_hit_sfx > 0.06:
                                sfx_events.append((sec, "blade"))
                                last_hit_sfx = sec
                            if cfg.damage_popups:
                                popups.append({"x": target["x"], "y": target["y"] - target["radius"], "text": f"SAW -{int(bdmg)}", "color": (60, 80, 255), "life": 0.6})

            for f in alive_list:
                if f["hp"] <= 0:
                    f["alive"] = False
                    sfx_events.append((sec, "ko"))
                    if cfg.screen_shake:
                        shake_mag = max(shake_mag, 12.0 * S)
                    if cfg.shockwaves:
                        shockwaves.append({"x": f["x"], "y": f["y"], "r": 20 * S, "max_r": 165 * S, "life": 0.42, "color": f["color"]})
                    if cfg.particles:
                        for _ in range(28):
                            ang = rng.uniform(0, math.tau)
                            spd = rng.uniform(130, 460) * S
                            particles.append({
                                "x": f["x"], "y": f["y"],
                                "vx": math.cos(ang) * spd, "vy": math.sin(ang) * spd,
                                "life": 0.65, "color": f["color"], "r": 5 * S,
                            })
                    if cfg.damage_popups:
                        popups.append({"x": f["x"], "y": f["y"], "text": "K.O.!", "color": (80, 80, 255), "life": 0.9})

        alive_list = [f for f in fighters if f["alive"]]
        if winner is None and grand_champion is None:
            round_timed_out = round_elapsed >= round_budget and sec < cfg.duration - 1.5
            final_sec_end = sec >= cfg.duration - 2.6
            if len(alive_list) == 1:
                winner = alive_list[0]
            elif len(alive_list) == 0:
                winner = max(fighters, key=lambda x: (x["hp"], x["dmg_dealt"]))
                winner["alive"] = True
                winner["hp"] = max(1.0, winner["hp"])
            elif round_timed_out or final_sec_end:
                if cfg.mode == "gauntlet_race":
                    winner = max(alive_list, key=lambda x: x["y"])
                else:
                    winner = max(alive_list, key=lambda x: (x["hp"], x["kills"], x["dmg_dealt"]))

            if winner is not None:
                win_time = sec
                winner["wins"] += 1
                win_streak_map[winner["code"]] = win_streak_map.get(winner["code"], 0) + 1
                sfx_events.append((sec, "win"))
                if cfg.confetti:
                    for _ in range(36):
                        confetti_list.append({
                            "x": rng.uniform(arena_left + 30 * S, arena_right - 30 * S),
                            "y": arena_top + rng.uniform(20 * S, 120 * S),
                            "vx": rng.uniform(-110, 110) * S,
                            "vy": rng.uniform(90, 260) * S,
                            "life": 1.4,
                            "color": (rng.randint(80, 255), rng.randint(80, 255), rng.randint(80, 255)),
                        })

        if winner is not None and grand_champion is None and cfg.tournament_loop:
            has_more_challengers = len(challenger_queue) > 0
            can_loop = (cfg.infinity_loop or len(codes) <= per_round) and sec < cfg.duration - 4.2
            if (has_more_challengers or can_loop) and sec < cfg.duration - 2.6:
                if sec - (win_time or sec) >= 1.15:
                    round_num += 1
                    round_start_sec = sec
                    round_pause_until = sec + 0.9
                    orbs.clear()
                    if has_more_challengers:
                        take_n = min(per_round - 1, len(challenger_queue))
                        next_challengers = challenger_queue[:take_n]
                        challenger_queue = challenger_queue[take_n:]
                    else:
                        others = [c for c in codes if c != winner["code"]]
                        rng.shuffle(others)
                        next_challengers = others[:per_round - 1]
                    batch_codes = [winner["code"]] + next_challengers
                    fighters = [
                        spawn_fighter(
                            c,
                            idx,
                            len(batch_codes),
                            wins=win_streak_map.get(c, 0),
                            carry_hp=winner["hp"] if idx == 0 else None,
                        )
                        for idx, c in enumerate(batch_codes)
                    ]
                    winner = None
                    win_time = None
                    sfx_events.append((sec, "go"))
                    alive_list = [f for f in fighters if f["alive"]]
            elif not has_more_challengers and not can_loop:
                grand_champion = winner
        elif winner is not None and not cfg.tournament_loop:
            grand_champion = winner

        if cfg.mode == "gauntlet_race":
            for bmp in bumpers:
                cv2.circle(frame, (int(bmp["x"]), int(bmp["y"])), int(bmp["r"]), theme["accent"], -1)
                cv2.circle(frame, (int(bmp["x"]), int(bmp["y"])), int(bmp["r"]), (255, 255, 255), 2)
            for bar in bars:
                x1 = int(bar["cx"] - math.cos(bar["ang"]) * bar["len"])
                y1 = int(bar["cy"] - math.sin(bar["ang"]) * bar["len"])
                x2 = int(bar["cx"] + math.cos(bar["ang"]) * bar["len"])
                y2 = int(bar["cy"] + math.sin(bar["ang"]) * bar["len"])
                cv2.line(frame, (x1, y1), (x2, y2), theme["danger"], max(6, int(10 * S)))
                cv2.line(frame, (x1, y1), (x2, y2), (255, 255, 255), max(2, int(3 * S)))

        for orb in orbs:
            ocol = (80, 255, 130) if orb["kind"] == "heal" else (60, 100, 255) if orb["kind"] == "rage" else (255, 230, 80) if orb["kind"] == "speed" else (140, 255, 220)
            cv2.circle(frame, (int(orb["x"]), int(orb["y"])), int(orb["r"]), ocol, -1)
            cv2.circle(frame, (int(orb["x"]), int(orb["y"])), int(orb["r"] + 3 * S), (255, 255, 255), 2)

        # Draw Shockwaves
        next_waves = []
        for sw in shockwaves:
            sw["life"] -= dt
            if sw["life"] > 0:
                prog = 1.0 - (sw["life"] / 0.42)
                cur_r = int(sw["r"] + (sw["max_r"] - sw["r"]) * max(0.0, min(1.0, prog)))
                cv2.circle(frame, (int(sw["x"]), int(sw["y"])), cur_r, sw["color"], max(2, int(3 * S)))
                next_waves.append(sw)
        shockwaves = next_waves

        for f in alive_list:
            if cfg.trails and len(f["trail"]) > 2:
                for ti, (tx, ty) in enumerate(f["trail"]):
                    tr = max(2, int(f["radius"] * 0.35 * (ti + 1) / len(f["trail"])))
                    cv2.circle(frame, (tx, ty), tr, f["color"], -1)

            x, y = int(f["x"]), int(f["y"])
            diam = int(f["radius"] * 2)
            bgr, alpha = get_sprite(f["code"], diam, f["is_boss"])
            _blend_sprite(frame, bgr, alpha, x, y)

            if f["rage_timer"] > 0:
                cv2.circle(frame, (x, y), int(f["radius"] + 6 * S), (60, 80, 255), max(3, int(4 * S)))
            if f["flash"] > 0.15:
                cv2.circle(frame, (x, y), int(f["radius"]), (255, 255, 255), max(3, int(4 * S)))

            if cfg.mode == "blade_duel":
                bx = int(f["x"] + math.cos(f["blade_angle"]) * (f["radius"] + 24 * S))
                by = int(f["y"] + math.sin(f["blade_angle"]) * (f["radius"] + 24 * S))
                cv2.line(frame, (x, y), (bx, by), (200, 200, 220), max(2, int(3 * S)))
                cv2.circle(frame, (bx, by), int(15 * S), (225, 230, 240), -1)
                cv2.circle(frame, (bx, by), int(15 * S), (70, 80, 255), 2)

            label_txt = f"{f['name'].upper()} ({f['wins']}W)" if f["wins"] > 0 else f["name"].upper()
            _draw_text(frame, label_txt, min(arena_bottom - int(22 * S), y + int(f["radius"] + 18 * S)), int(19 * S), (255, 255, 255), max(2, int(3 * S)), cx=x)
            if cfg.mode != "gauntlet_race":
                bw = int(124 * S)
                bh = max(6, int(10 * S))
                bx0 = max(arena_left + 6, min(arena_right - bw - 6, x - bw // 2))
                by0 = max(arena_top + 6, y - int(f["radius"]) - int(18 * S))
                cv2.rectangle(frame, (bx0, by0), (bx0 + bw, by0 + bh), (40, 42, 54), -1)
                frac = max(0.0, min(1.0, f["hp"] / f["max_hp"]))
                bcol = (70, 230, 110) if frac > 0.45 else (50, 175, 255) if frac > 0.22 else (60, 65, 255)
                cv2.rectangle(frame, (bx0, by0), (bx0 + int(bw * frac), by0 + bh), bcol, -1)

        next_particles = []
        for p in particles:
            p["x"] += p["vx"] * dt
            p["y"] += p["vy"] * dt
            p["life"] -= dt
            if p["life"] > 0:
                cv2.circle(frame, (int(p["x"]), int(p["y"])), max(2, int(p["r"])), p["color"], -1)
                next_particles.append(p)
        particles = next_particles

        next_conf = []
        for cf in confetti_list:
            cf["x"] += cf["vx"] * dt
            cf["y"] += cf["vy"] * dt
            cf["life"] -= dt
            if cf["life"] > 0:
                cv2.rectangle(frame, (int(cf["x"]), int(cf["y"])), (int(cf["x"] + 8 * S), int(cf["y"] + 8 * S)), cf["color"], -1)
                next_conf.append(cf)
        confetti_list = next_conf

        next_popups = []
        for pop in popups:
            pop["y"] -= 55 * S * dt
            pop["life"] -= dt
            if pop["life"] > 0:
                _draw_text(frame, pop["text"], int(pop["y"]), int(22 * S), pop["color"], 3, cx=int(pop["x"]))
                next_popups.append(pop)
        popups = next_popups

        if cfg.screen_shake and shake_mag > 0.5:
            sx = int(rng.uniform(-shake_mag, shake_mag))
            sy = int(rng.uniform(-shake_mag, shake_mag))
            M = np.float32([[1, 0, sx], [0, 1, sy]])
            frame = cv2.warpAffine(frame, M, (W, H), borderMode=cv2.BORDER_REPLICATE)
            shake_mag *= 0.78

        if sec < 1.5:
            txt = "3... 2... 1..." if sec < 1.1 else "ROUND 1 FIGHT!"
            _draw_text(frame, txt, int(195 * S), int(36 * S), (80, 230, 255), max(2, int(4 * S)))
        elif grand_champion is not None:
            _draw_text(frame, f"CHAMPION: {grand_champion['name'].upper()}!", int(195 * S), int(38 * S), (110, 255, 130), max(2, int(4 * S)))
        elif winner is not None:
            _draw_text(frame, f"{winner['name'].upper()} -> NEXT ROUND!", int(195 * S), int(32 * S), (110, 255, 130), max(2, int(4 * S)))
        elif sec < round_pause_until:
            _draw_text(frame, f"ROUND {round_num}  |  FIGHT!", int(195 * S), int(34 * S), (80, 230, 255), max(2, int(4 * S)))
        elif sudden_death and cfg.mode != "gauntlet_race":
            _draw_text(frame, f"R{round_num} SUDDEN DEATH! | {int(sec):02d}s", int(195 * S), int(26 * S), (80, 95, 255), max(2, int(3 * S)))
        else:
            left_info = f"Q:{len(challenger_queue)}" if cfg.tournament_loop and challenger_queue else f"ALIVE:{len(alive_list)}"
            _draw_text(frame, f"ROUND {round_num} | {left_info} | {int(sec):02d}s", int(195 * S), int(26 * S), (255, 255, 255), max(2, int(3 * S)))

        writer.write(frame)
        if progress_cb and (frame_no % 10 == 0 or frame_no == total_frames - 1):
            progress_cb(frame_no + 1, total_frames, "rendering")

    writer.release()
    if progress_cb:
        progress_cb(total_frames, total_frames, "audio")

    wav_path = output_path.with_suffix(".wav")
    _synthesize_audio(wav_path, cfg.duration, cfg, sfx_events)

    if progress_cb:
        progress_cb(total_frames, total_frames, "encoding")

    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg, "-y", "-i", str(temp_mp4), "-i", str(wav_path),
        "-c:v", "libx264", "-preset", "ultrafast", "-tune", "fastdecode", "-threads", "0",
        "-crf", "19", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-map", "0:v:0", "-map", "1:a:0",
        "-movflags", "+faststart", str(output_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    temp_mp4.unlink(missing_ok=True)
    wav_path.unlink(missing_ok=True)
    if res.returncode != 0:
        raise RuntimeError(f"FFmpeg encode failed: {res.stderr[-600:]}")

    champ = grand_champion or winner
    return {
        "output": str(output_path),
        "filename": output_path.name,
        "size_bytes": output_path.stat().st_size,
        "winner": champ["name"] if champ else "Draw",
        "rounds": round_num,
        "duration": cfg.duration,
        "resolution": f"{W}x{H}",
        "fps": FPS,
    }
