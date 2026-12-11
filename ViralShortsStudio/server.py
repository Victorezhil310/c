from __future__ import annotations

import re
import sys
import threading
import time
import uuid
import webbrowser
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any

import uvicorn
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

import os

STUDIO_DIR = Path(__file__).resolve().parent
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from countries import COUNTRIES, ensure_flag_file
from engine import AUDIO_STYLES, MODES, THEMES, RenderConfig, render_short

WORKSPACE_ROOT = STUDIO_DIR.parent
OUTPUTS_DIR = WORKSPACE_ROOT / "outputs"
STATIC_DIR = STUDIO_DIR / "static"
OUTPUTS_DIR.mkdir(parents=True, exist_ok=True)

SERVER_PORT = int(os.environ.get("PORT", "8765"))

@asynccontextmanager
async def lifespan(app: FastAPI):
    def _open():
        time.sleep(1.2)
        try:
            webbrowser.open(f"http://127.0.0.1:{SERVER_PORT}/")
        except Exception:
            pass
    threading.Thread(target=_open, daemon=True).start()
    yield

app = FastAPI(title="Viral Shorts Studio", version="2.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

JOBS: dict[str, dict[str, Any]] = {}
JOBS_LOCK = threading.Lock()

PRESETS = [
    {
        "id": "all_40_infinity",
        "label": "All 40 Flags ∞ Loop",
        "mode": "arena_battle",
        "countries": list(COUNTRIES.keys()),
        "title": "WORLD FLAGS TOURNAMENT",
        "subtitle": "WIN = NEXT ROUND!",
        "theme": "cyber_neon",
        "audio_style": "mega_bass",
        "bpm": 152,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 4,
        "bass_boost": 1.6,
    },
    {
        "id": "india_vs_world",
        "label": "India vs World",
        "mode": "arena_battle",
        "countries": ["IN", "US", "JP", "BR", "GB", "FR", "DE", "PK"],
        "title": "INDIA VS WORLD",
        "subtitle": "WIN = NEXT ROUND!",
        "theme": "cyber_neon",
        "audio_style": "phonk",
        "bpm": 150,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 4,
        "bass_boost": 1.4,
    },
    {
        "id": "blade_clash",
        "label": "Spinning Blades",
        "mode": "blade_duel",
        "countries": ["US", "RU", "CN", "IN", "JP", "KR", "BR", "DE"],
        "title": "BLADE DUEL ARENA",
        "subtitle": "WINNER ADVANCES!",
        "theme": "magma_pit",
        "audio_style": "mega_bass",
        "bpm": 162,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 4,
        "bass_boost": 1.8,
    },
    {
        "id": "lava_ring",
        "label": "Lava Ring Survival",
        "mode": "shrinking_ring",
        "countries": ["FR", "DE", "GB", "IT", "ES", "PT", "NL", "SE"],
        "title": "EURO LAVA SURVIVAL",
        "subtitle": "STAY IN THE CIRCLE!",
        "theme": "magma_pit",
        "audio_style": "epic_bass",
        "bpm": 135,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 4,
        "bass_boost": 1.5,
    },
    {
        "id": "gauntlet_escape",
        "label": "Maze Escape Race",
        "mode": "gauntlet_race",
        "countries": ["JP", "KR", "IN", "BR", "CA"],
        "title": "ESCAPE THE GAUNTLET",
        "subtitle": "FIRST TO PORTAL WINS!",
        "theme": "matrix_grid",
        "audio_style": "arcade",
        "bpm": 148,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 5,
        "bass_boost": 1.3,
    },
    {
        "id": "titan_boss",
        "label": "Titan Boss Raid",
        "mode": "boss_raid",
        "countries": ["US", "IN", "PK", "BD", "NP", "LK", "CN", "RU"],
        "title": "GIANT BOSS RAID",
        "subtitle": "CHALLENGERS VS TITAN!",
        "theme": "gold_championship",
        "audio_style": "epic_bass",
        "bpm": 136,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 5,
        "bass_boost": 1.7,
    },
    {
        "id": "grow_snowball",
        "label": "Grow & Eat Chaos",
        "mode": "grow_eat",
        "countries": ["BR", "AR", "MX", "PT", "ES", "IT", "AU", "NZ"],
        "title": "EAT TO GROW HUGE!",
        "subtitle": "BIGGEST FLAG CRUSHES ALL",
        "theme": "arctic_ice",
        "audio_style": "hyper_trap",
        "bpm": 156,
        "tournament_loop": True,
        "infinity_loop": True,
        "fighters_per_round": 4,
        "bass_boost": 1.5,
    },
]


class RenderRequest(BaseModel):
    mode: str = "arena_battle"
    countries: list[str] = Field(default_factory=lambda: ["IN", "US", "JP", "BR"], min_length=2, max_length=150)
    title: str = "COUNTRY FLAGS BATTLE"
    subtitle: str = "WIN = NEXT ROUND!"
    theme: str = "cyber_neon"
    duration: int = Field(default=45, ge=10, le=1800)
    fps: int = Field(default=30, ge=15, le=240)
    width: int = Field(default=720, ge=360, le=16384)
    height: int = Field(default=1280, ge=640, le=16384)
    ball_size: int = Field(default=165, ge=50, le=400)
    gravity: float = Field(default=420.0, ge=0.0, le=5000.0)
    speed_mult: float = Field(default=1.0, ge=0.2, le=5.0)
    bounciness: float = Field(default=0.96, ge=0.2, le=1.5)
    start_hp: int = Field(default=100, ge=40, le=500)
    damage_mult: float = Field(default=1.0, ge=0.4, le=3.5)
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
    fighters_per_round: int = Field(default=4, ge=2, le=12)
    winner_heal_mode: str = "full"
    audio_style: str = "phonk"
    bpm: int = Field(default=150, ge=90, le=190)
    bass_boost: float = Field(default=1.4, ge=0.3, le=2.6)
    music_vol: float = Field(default=0.75, ge=0.0, le=1.5)
    sfx_vol: float = Field(default=0.85, ge=0.0, le=1.5)
    sfx_enabled: bool = True
    seed: int = 2026
    filename: str = ""


def _safe_filename(raw: str, mode: str) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9_\-]+", "_", raw.strip()).strip("_")
    if not cleaned:
        cleaned = f"{mode}_{int(time.time())}"
    if not cleaned.lower().endswith(".mp4"):
        cleaned += ".mp4"
    return cleaned


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/")
def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/meta")
def get_meta() -> dict[str, Any]:
    # Filter presets to valid countries only
    clean_presets = []
    for p in PRESETS:
        valid_c = [c for c in p["countries"] if c in COUNTRIES]
        if len(valid_c) >= 2:
            clean_presets.append({**p, "countries": valid_c})
    return {
        "modes": [{"id": k, "name": v} for k, v in MODES.items()],
        "themes": [{"id": k, "name": v["name"]} for k, v in THEMES.items()],
        "audio_styles": [{"id": k, "name": v} for k, v in AUDIO_STYLES.items()],
        "countries": [{"code": k, **v} for k, v in COUNTRIES.items()],
        "presets": clean_presets,
    }


@app.get("/api/flags/{code}.png")
def get_flag_png(code: str) -> FileResponse:
    clean = re.sub(r"[^A-Za-z]", "", code).upper()
    if clean not in COUNTRIES:
        raise HTTPException(status_code=404, detail="Unknown country code")
    path = ensure_flag_file(clean)
    return FileResponse(path, media_type="image/png", headers={"Cache-Control": "public, max-age=86400"})


@app.post("/api/render")
def start_render(req: RenderRequest) -> dict[str, str]:
    if req.mode not in MODES:
        raise HTTPException(status_code=400, detail="Invalid mode")
    if req.theme not in THEMES:
        raise HTTPException(status_code=400, detail="Invalid theme")
    if req.audio_style not in AUDIO_STYLES:
        raise HTTPException(status_code=400, detail="Invalid audio style")
    if req.fps not in (30, 60, 120):
        raise HTTPException(status_code=400, detail="FPS must be 30, 60, or 120")
    if (req.width, req.height) not in ((720, 1280), (1080, 1920), (2160, 3840), (4320, 7680), (8640, 15360)):
        raise HTTPException(status_code=400, detail="Resolution must be 720x1280, 1080x1920, 2160x3840, 4320x7680, or 8640x15360")

    codes = [c.upper() for c in req.countries if c.upper() in COUNTRIES]
    if len(codes) < 2:
        raise HTTPException(status_code=400, detail="Select at least 2 valid countries")

    fname = _safe_filename(req.filename, req.mode)
    out_path = OUTPUTS_DIR / fname
    job_id = uuid.uuid4().hex[:12]

    cfg = RenderConfig(
        mode=req.mode,
        countries=codes,
        title=req.title or "VIRAL SHORTS BATTLE",
        subtitle=req.subtitle or "WIN = NEXT ROUND!",
        theme=req.theme,
        duration=req.duration,
        fps=req.fps,
        width=req.width,
        height=req.height,
        ball_size=req.ball_size,
        gravity=req.gravity,
        speed_mult=req.speed_mult,
        bounciness=req.bounciness,
        start_hp=req.start_hp,
        damage_mult=req.damage_mult,
        shrinking_zone=req.shrinking_zone,
        powerups=req.powerups,
        cartoon_eyes=req.cartoon_eyes,
        trails=req.trails,
        particles=req.particles,
        screen_shake=req.screen_shake,
        damage_popups=req.damage_popups,
        shockwaves=req.shockwaves,
        bass_pulse=req.bass_pulse,
        confetti=req.confetti,
        tournament_loop=req.tournament_loop,
        infinity_loop=req.infinity_loop,
        fighters_per_round=req.fighters_per_round,
        winner_heal_mode=req.winner_heal_mode,
        audio_style=req.audio_style,
        bpm=req.bpm,
        bass_boost=req.bass_boost,
        music_vol=req.music_vol,
        sfx_vol=req.sfx_vol,
        sfx_enabled=req.sfx_enabled,
        seed=req.seed,
    )

    with JOBS_LOCK:
        JOBS[job_id] = {
            "job_id": job_id,
            "status": "queued",
            "stage": "initializing",
            "frame": 0,
            "total": req.duration * req.fps,
            "percent": 0,
            "filename": fname,
            "result": None,
            "error": None,
        }

    def run_job() -> None:
        def on_progress(frame: int, total: int, stage: str) -> None:
            pct = int(round((frame / max(1, total)) * (85 if stage == "rendering" else 92 if stage == "audio" else 98)))
            with JOBS_LOCK:
                JOBS[job_id].update({
                    "status": "running",
                    "stage": stage,
                    "frame": frame,
                    "total": total,
                    "percent": min(99, pct),
                })

        try:
            res = render_short(cfg, out_path, progress_cb=on_progress)
            with JOBS_LOCK:
                JOBS[job_id].update({
                    "status": "done",
                    "stage": "complete",
                    "percent": 100,
                    "result": res,
                })
        except Exception as exc:
            with JOBS_LOCK:
                JOBS[job_id].update({
                    "status": "error",
                    "stage": "failed",
                    "error": str(exc),
                })

    threading.Thread(target=run_job, daemon=True).start()
    return {"job_id": job_id, "filename": fname}


@app.get("/api/render/{job_id}")
def get_render_status(job_id: str) -> JSONResponse:
    with JOBS_LOCK:
        job = JOBS.get(job_id)
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        return JSONResponse(dict(job))


@app.get("/api/videos")
def list_videos() -> dict[str, Any]:
    items = []
    for p in sorted(OUTPUTS_DIR.glob("*.mp4"), key=lambda f: f.stat().st_mtime, reverse=True):
        if p.name.endswith("_silent.mp4") or p.name.endswith("_raw.tmp_video") or p.name.startswith("temp_"):
            continue
        st = p.stat()
        if st.st_size < 1000:
            continue
        items.append({
            "filename": p.name,
            "size_bytes": st.st_size,
            "modified": int(st.st_mtime),
            "url": f"/outputs/{p.name}",
        })
    return {"videos": items, "outputs_dir": str(OUTPUTS_DIR)}


@app.get("/outputs/{filename}")
def serve_video(filename: str, download: int = Query(default=0)) -> FileResponse:
    clean = Path(filename).name
    target = OUTPUTS_DIR / clean
    if not target.is_file() or target.suffix.lower() != ".mp4":
        raise HTTPException(status_code=404, detail="Video not found")
    headers = {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Expose-Headers": "Content-Disposition",
    }
    if download:
        headers["Content-Disposition"] = f'attachment; filename="{clean}"'
    return FileResponse(target, media_type="video/mp4", headers=headers)


@app.delete("/api/videos/{filename}")
def delete_video(filename: str) -> dict[str, str]:
    clean = Path(filename).name
    target = OUTPUTS_DIR / clean
    if not target.is_file() or target.suffix.lower() != ".mp4":
        raise HTTPException(status_code=404, detail="Video not found")
    target.unlink()
    return {"deleted": clean}


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=SERVER_PORT, log_level="info")
