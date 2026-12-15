#!/usr/bin/env python3
"""Ensambla src/*.html (+ parciales) en páginas estáticas en la raíz del repo.
Uso: python3 tools/build.py
"""
import pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
src = root / "src"
parts = {k: (src / f"_{k}.html").read_text(encoding="utf8") for k in ("head", "nav", "footer", "icons")}
for page in sorted(src.glob("*.html")):
    if page.name.startswith("_"):
        continue
    html = page.read_text(encoding="utf8")
    meta = dict(re.findall(r"<!--\s*(\w+):\s*(.*?)\s*-->", html[:700]))
    head = parts["head"]
    for k in ("title", "desc", "og", "body"):
        head = head.replace("{{%s}}" % k, meta.get(k, ""))
    out = html.replace("<!--HEAD-->", head).replace("<!--ICONS-->", parts["icons"])
    out = out.replace("<!--NAV-->", parts["nav"].replace("{{page}}", meta.get("page", ""))).replace("<!--FOOTER-->", parts["footer"])
    out = re.sub(r"^(<!--\s*\w+:.*?-->\n)+", "", out)
    (root / page.name).write_text(out, encoding="utf8")
    print("✔", page.name)
