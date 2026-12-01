#!/bin/bash
cd "$(dirname "$0")"
if ! command -v python3 >/dev/null 2>&1; then
  echo "Falta Python 3. Instálalo desde https://www.python.org/downloads/"
  open "https://www.python.org/downloads/" 2>/dev/null || xdg-open "https://www.python.org/downloads/" 2>/dev/null
  read -p "Pulsa Enter para salir"; exit 1
fi
if [ ! -d .venv ]; then
  echo "Preparando por primera vez, espera un momento..."
  python3 -m venv .venv
fi
source .venv/bin/activate
echo "Comprobando actualizaciones..."
python -m pip install -q --upgrade pip
python -m pip install -q --upgrade -r requirements.txt
python app.py
