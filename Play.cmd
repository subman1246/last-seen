@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo For AI dialogue, install Node.js 22.9 or newer. Opening the offline game.
  start "" "%~dp0index.html"
  pause
  exit /b
)
set PORT=4173
echo Keep this window open while you play. Press Ctrl+C to stop.
echo Open http://127.0.0.1:4173 in your browser.
node server.mjs --open
if errorlevel 1 pause
