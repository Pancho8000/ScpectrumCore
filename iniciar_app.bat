@echo off
echo Iniciando SpectrumCore...
start "" "http://localhost:8000"
python -m http.server 8000
pause