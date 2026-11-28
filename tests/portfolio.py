"""Verify static portfolio structure and local assets."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

root = Path("docs")
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.anchors = []
        self.assets = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            assert attrs["id"] not in self.ids, ("Duplicate ID", attrs["id"])
            self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.anchors.append(attrs["href"][1:])
        if tag in ("link", "script", "img"):
            url = attrs.get("href") or attrs.get("src")
            if url and not urlsplit(url).scheme and not url.startswith("//"):
                self.assets.append(urlsplit(url).path)
page = Page()
page.feed((root / "index.html").read_text(encoding="utf-8"))
assert page.ids >= {"inicio", "proyectos", "conocimientos", "sobre-mi", "theme"}
for anchor in page.anchors:
    assert anchor in page.ids, ("Missing anchor", anchor)
for asset in page.assets:
    assert (root / asset).is_file(), ("Missing asset", asset)
print("Portfolio structure, anchors and local assets: OK")
