"""Descargador de vídeos: YouTube, TikTok, Instagram, Facebook y más.

Se ejecuta en tu propio ordenador. Abre http://127.0.0.1:5000 en el navegador.
"""
import os
import shutil
import tempfile
import threading
import webbrowser
from pathlib import Path

from flask import Flask, jsonify, render_template, request, send_file, after_this_request
import yt_dlp

try:
    import imageio_ffmpeg
    FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
except Exception:  # sin imageio-ffmpeg: usar el del sistema si existe
    FFMPEG = shutil.which("ffmpeg")

app = Flask(__name__)
DOWNLOADS = Path.home() / "Downloads" / "VideosDescargados"
BROWSERS = {"chrome", "firefox", "edge", "safari", "brave", "opera"}


def platform_of(url: str) -> str:
    u = url.lower()
    for key, name in (("youtu", "YouTube"), ("tiktok", "TikTok"), ("instagram", "Instagram"),
                      ("facebook", "Facebook"), ("fb.watch", "Facebook"), ("x.com", "X / Twitter"),
                      ("twitter", "X / Twitter")):
        if key in u:
            return name
    return "Otra web"


def base_opts(browser: str | None) -> dict:
    opts = {"quiet": True, "no_warnings": True, "noplaylist": True}
    if FFMPEG:
        opts["ffmpeg_location"] = FFMPEG
    if browser in BROWSERS:
        opts["cookiesfrombrowser"] = (browser,)
    return opts


def friendly_error(e: Exception) -> str:
    msg = str(e)
    low = msg.lower()
    if "login" in low or "private" in low or "cookies" in low or "rate-limit" in low:
        return ("Este vídeo necesita que hayas iniciado sesión. Marca la opción "
                "'Usar mi sesión del navegador', elige el navegador donde tienes la sesión "
                "abierta y vuelve a intentarlo.")
    if any(k in low for k in ("urlopen error", "timed out", "connection", "proxy", "getaddrinfo")):
        return "No hay conexión con esa web. Comprueba tu internet y vuelve a intentarlo."
    if "unsupported url" in low:
        return "Ese enlace no es compatible. Comprueba que has copiado el enlace del vídeo."
    if "unable to download" in low or "http error 404" in low:
        return "No se pudo acceder al vídeo. Puede que se haya borrado o sea privado."
    return "No se pudo descargar: " + msg.replace("ERROR: ", "")[:300]


@app.get("/")
def index():
    return render_template("index.html", folder=str(DOWNLOADS), has_ffmpeg=bool(FFMPEG))


@app.post("/api/info")
def info():
    data = request.get_json(force=True)
    url = (data.get("url") or "").strip()
    if not url.startswith(("http://", "https://")):
        return jsonify(error="Pega un enlace que empiece por http:// o https://"), 400
    try:
        with yt_dlp.YoutubeDL(base_opts(data.get("browser"))) as ydl:
            meta = ydl.extract_info(url, download=False)
    except Exception as e:
        return jsonify(error=friendly_error(e)), 400
    return jsonify(
        title=meta.get("title") or "Vídeo",
        thumbnail=meta.get("thumbnail"),
        duration=meta.get("duration"),
        uploader=meta.get("uploader") or meta.get("channel"),
        platform=platform_of(url),
    )


@app.post("/api/download")
def download():
    data = request.get_json(force=True)
    url = (data.get("url") or "").strip()
    mode = data.get("mode", "video")
    quality = str(data.get("quality", "best"))
    tmp = Path(tempfile.mkdtemp(prefix="descarga_"))
    opts = base_opts(data.get("browser"))
    opts["outtmpl"] = str(tmp / "%(title).80s.%(ext)s")
    opts["restrictfilenames"] = False

    if mode == "audio":
        opts["format"] = "bestaudio/best"
        if FFMPEG:
            opts["postprocessors"] = [{"key": "FFmpegExtractAudio",
                                       "preferredcodec": "mp3", "preferredquality": "192"}]
    else:
        h = "" if quality == "best" else f"[height<={int(quality)}]"
        if FFMPEG:
            opts["format"] = (f"bv*{h}[ext=mp4]+ba[ext=m4a]/bv*{h}+ba/b{h}/b")
            opts["merge_output_format"] = "mp4"
        else:  # sin ffmpeg solo se pueden bajar formatos ya combinados
            opts["format"] = f"b{h}[ext=mp4]/b{h}/b"

    try:
        with yt_dlp.YoutubeDL(opts) as ydl:
            ydl.download([url])
    except Exception as e:
        shutil.rmtree(tmp, ignore_errors=True)
        return jsonify(error=friendly_error(e)), 400

    files = [p for p in tmp.iterdir() if p.is_file() and not p.name.endswith((".part", ".ytdl"))]
    if not files:
        shutil.rmtree(tmp, ignore_errors=True)
        return jsonify(error="La descarga terminó pero no se encontró el archivo."), 500
    f = max(files, key=lambda p: p.stat().st_size)

    # Guardar también una copia en la carpeta Descargas/VideosDescargados
    try:
        DOWNLOADS.mkdir(parents=True, exist_ok=True)
        shutil.copy2(f, DOWNLOADS / f.name)
    except OSError:
        pass

    @after_this_request
    def cleanup(resp):
        resp.call_on_close(lambda: shutil.rmtree(tmp, ignore_errors=True))
        return resp

    return send_file(f, as_attachment=True, download_name=f.name)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    if not os.environ.get("NO_BROWSER"):
        threading.Timer(1.2, lambda: webbrowser.open(f"http://127.0.0.1:{port}")).start()
    print(f"\n  Descargador abierto en: http://127.0.0.1:{port}\n  (Cierra esta ventana para apagarlo)\n")
    app.run(host="127.0.0.1", port=port, debug=False)
