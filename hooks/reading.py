"""Provide navigation trails for search and theme icons for article controls."""

import json
from pathlib import Path

import material


ICON_DIR = Path(material.__file__).parent / "templates/.icons/material"
ICONS = (
    "wrap", "wrap-disabled", "arrow-expand-horizontal", "arrow-collapse-horizontal",
    "magnify-plus-outline", "chevron-double-down", "chevron-double-up",
    "format-list-numbered",
)
trails = {}


def on_pre_build(**kwargs):
    trails.clear()


def on_page_content(html, *, page, **kwargs):
    trails[page.url] = " / ".join(str(a.title) for a in reversed(page.ancestors))
    src = page.file.src_uri
    if "/" in src and not src.endswith("/index.md"):
        return '<div data-reading hidden></div>' + html
    return html


def on_post_build(*, config, **kwargs):
    icons = {key: (ICON_DIR / f"{key}.svg").read_text("utf8") for key in ICONS}
    data = json.dumps({"paths": trails, "icons": icons}, ensure_ascii=False)
    (Path(config.site_dir) / "reading.json").write_text(data, encoding="utf8")
