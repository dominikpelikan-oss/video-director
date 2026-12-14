"""Flache Kopie der HyperFrames-Komposition für die Prüfskripte der Skill-Bibliothek (check_render, action_frames).

Die Prüfskripte laden nur index.html und spulen nur die Haupt-Zeitleiste. Dieses Skript setzt jede
Unterkomposition (data-composition-src) an ihre Stelle, verschiebt deren data-start um den Start des Platzhalters
und hängt ihre Zeitleisten in die Haupt-Zeitleiste ein. Ergebnis: build/flat/index.html (Medien über ../).
Aufruf: python3 tools/build/flatten.py build
"""
import re, sys, pathlib

build = pathlib.Path(sys.argv[1]).resolve()
src = (build / "index.html").read_text(encoding="utf-8")
host_re = re.compile(r'<div id="([^"]+)" data-composition-id="([^"]+)" data-composition-src="([^"]+)" data-start="([\d.]+)" data-duration="([\d.]+)"></div>')
adds = []

def inline(m):
    _, cid, path, start, dur = m.groups(); start = float(start)
    sub = (build / path).read_text(encoding="utf-8")
    head_styles = "".join(re.findall(r"<style>.*?</style>", sub, re.S))
    body = re.search(r"<body>(.*)</body>", sub, re.S).group(1)
    body = re.sub(r'data-start="([\d.]+)"', lambda d: f'data-start="{float(d.group(1)) + start:g}"', body)
    # Unterkomposition nur in ihrem Fenster sichtbar
    body = body.replace(f'data-composition-id="{cid}"', f'data-composition-id="{cid}" data-start="{start:g}" data-duration="{dur}"', 1)
    adds.append((cid, start))
    return head_styles + body

src = src.replace('src="media/', 'src="../media/').replace('src="gsap.min.js"', 'src="../gsap.min.js"')
flat = host_re.sub(inline, src)
hook = "".join(f'window.__timelines["{cid}"].paused(false); tl.add(window.__timelines["{cid}"], {start});\n    ' for cid, start in adds)
flat = flat.replace('window.__timelines = window.__timelines || {};\n    window.__timelines["root"] = tl;',
                    hook + 'window.__timelines = window.__timelines || {};\n    window.__timelines["root"] = tl;', 1)
# Die eingebetteten Skripte erwarten window.LINES vor sich
flat = flat.replace('<script src="../gsap.min.js"></script>', '<script src="../gsap.min.js"></script>\n<script src="../lines.js"></script>', 1)
# jede eingebettete Zeitleiste in einen eigenen Block, damit sich „const tl“ nicht stört
flat = re.sub(r"<script>(.*?)</script>", lambda m: "<script>{" + m.group(1) + "}</script>", flat, flags=re.S)
out = build / "flat"; out.mkdir(exist_ok=True)
(out / "index.html").write_text(flat, encoding="utf-8")
print(out / "index.html", "–", len(adds), "Unterkompositionen eingesetzt")
exc = build / "render-check-exceptions.json"
if exc.exists():
    (out / exc.name).write_text(exc.read_text(encoding="utf-8"), encoding="utf-8")
