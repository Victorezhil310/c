@echo off
title Viral Shorts Studio
cd /d "%~dp0ViralShortsStudio"
echo ========================================================
echo   VIRAL SHORTS STUDIO
echo ========================================================
echo   Starting backend server on http://127.0.0.1:8765 ...
echo   Browser will open automatically once ready.
echo   Keep this command prompt window open while using studio.
echo ========================================================
echo.
python server.py
pause
