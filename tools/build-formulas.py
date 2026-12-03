"""Rebuild the printable formula index from the main page."""
from pathlib import Path
import re

root = Path(__file__).resolve().parent.parent
source = (root / "index.html").read_text(encoding="utf-8")
sections = []
links = []
for subject, heading, body in re.findall(
    r'<section id="([^"]+)" class="category">\s*<h2>(.*?)</h2>(.*?)</section>',
    source, re.S,
):
    if subject == "constants":
        continue
    name = heading.split(" ", 1)[-1]
    links.append(f'<a href="#{subject}">{name}</a>')
    groups = []
    for card in body.split('<div class="formula-card">')[1:]:
        title = re.search(r"<h3>(.*?)</h3>", card)[1]
        formulas = re.search(r'<div class="formula">(.*?)</div>', card, re.S)[1]
        groups.append(f'        <article><h3>{title}</h3><div class="formula">{formulas}</div></article>')
    sections.append(
        f'    <section id="{subject}"><h2>{name}</h2>\n'
        + "\n".join(groups) + "\n    </section>"
    )

(root / "formulas.html").write_text(f"""<!doctype html>
<html lang="ja">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>公式一覧 | 物理公式集</title>
    <link rel="stylesheet" href="style.css">
</head>
<body class="reference">
    <header class="reference-header">
        <a href="index.html">物理公式集に戻る</a>
        <button type="button" onclick="window.print()">印刷</button>
    </header>
    <main class="reference-main">
        <h1 class="page-title">公式一覧</h1>
        <label>学習範囲 <select id="course"><option value="all">すべて</option><option value="basic">物理基礎</option><option value="physics">物理</option><option value="advanced">発展</option></select></label>
        <nav class="reference-nav" aria-label="分野別目次">{''.join(links)}</nav>
{chr(10).join(sections)}
    </main>
<script src="reference.js"></script>
</body>
</html>
""", encoding="utf-8")
