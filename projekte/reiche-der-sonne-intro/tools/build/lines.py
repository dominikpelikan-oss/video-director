"""Liest die Zeilen aus script.md (Tabelle: | # | Szene | Zeit | Zeile | ...) und schreibt build/lines.js."""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
lines = {}
for row in (root / "script.md").read_text(encoding="utf-8").splitlines():
    m = re.match(r"\|\s*(\d\d)\s*\|[^|]*\|[^|]*\|\s*([^|]+?)\s*\|", row)
    if m and m.group(2) not in ("–", "-", ""):
        lines["l" + m.group(1)] = m.group(2)
(root / "build" / "lines.js").write_text("window.LINES = " + json.dumps(lines, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print(json.dumps(lines, ensure_ascii=False, indent=1))
