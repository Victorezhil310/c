import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
STUDIO_DIR = ROOT_DIR / "ViralShortsStudio"
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from ViralShortsStudio.server import app

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.environ.get("PORT", 8765))
    uvicorn.run(app, host="0.0.0.0", port=port)
