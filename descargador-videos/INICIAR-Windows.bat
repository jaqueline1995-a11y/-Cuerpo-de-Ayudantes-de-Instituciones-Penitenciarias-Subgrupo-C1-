@echo off
chcp 65001 >nul
title Descargador de Videos
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Falta Python. Instalalo desde https://www.python.org/downloads/
  echo  IMPORTANTE: marca la casilla "Add Python to PATH" al instalar.
  echo.
  start https://www.python.org/downloads/
  pause
  exit /b
)
if not exist ".venv" (
  echo Preparando por primera vez, espera un momento...
  python -m venv .venv
)
call .venv\Scripts\activate.bat
echo Comprobando actualizaciones...
python -m pip install -q --upgrade pip
python -m pip install -q --upgrade -r requirements.txt
python app.py
pause
