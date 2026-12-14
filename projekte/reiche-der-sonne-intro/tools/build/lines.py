"""Liest die Zeilen aus script.md (Tabelle: | # | Szene | Zeit | Zeile | ...) und schreibt build/lines.js."""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
lines = {}
for row in (root / "script.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d\d)\s*\|[^|]*\|[^|]*\|\s*([^|]+?)\s*\|", row)
    if m and m.group(2) not in ("–", "-", ""):
        text = m.group(2).replace("**", "")
        if " · " in text:                     # Titel · Unterzeile
            a, b = text.split(" · ", 1)
            lines["l" + m.group(1) + "a"], lines["l" + m.group(1) + "b"] = a, b
        else:
            lines["l" + m.group(1)] = text
(root / "build" / "lines.js").write_text("window.LINES = " + json.dumps(lines, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(json.dumps(lines, ensure_ascii=False, indent=1))
