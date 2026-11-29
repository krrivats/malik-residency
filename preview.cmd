@echo off
cd /d "%~dp0"
echo Malik's Residency - local preview
echo Opening http://127.0.0.1:8137  (press Ctrl+C to stop the server)
start "" http://127.0.0.1:8137
python -m http.server 8137 --bind 127.0.0.1
