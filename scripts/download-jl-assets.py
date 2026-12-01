import concurrent.futures
import html
import json
import re
import urllib.request
from pathlib import Path
from html.parser import HTMLParser

root = Path("artifacts/jl-interiors")
data = json.loads((root / "source-content.json").read_text())
assets = root / "public" / "images"
assets.mkdir(parents=True, exist_ok=True)
source = root / "source"
source.mkdir(exist_ok=True)
urls = set(re.findall(r"https://static\.wixstatic\.com/media/[^)\s]+", json.dumps(data)))
urls = {u.rstrip('\\",') for u in urls}
urls.add(data["brand"]["images"]["logo"])
manifest = {}

class Text(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip = 0
        self.lines = []
    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"): self.skip += 1
    def handle_endtag(self, tag):
        if tag in ("script", "style"): self.skip = max(0, self.skip - 1)
    def handle_data(self, d):
        if not self.skip and d.strip(): self.lines.append(d.strip())

for page in ["", "services", "about-us", "projects", "contact", "careers", "s-projects-side-by-side"]:
    raw = urllib.request.urlopen("https://www.jlinteriors.ca/" + page).read().decode()
    slug = page or "home"
    (source / (slug + ".html")).write_text(raw)
    t = Text()
    t.feed(raw)
    (source / (slug + ".txt")).write_text("\n".join(t.lines))
    if not page:
        links = re.findall(r'<link[^>]+href="([^"]+)"', raw)
        font_css = []
        for link in links:
            if "font" in link and ("css" in link or "type=" in link):
                try: font_css.append(urllib.request.urlopen(html.unescape(link)).read().decode())
                except Exception: pass
        (source / "fonts.css").write_text("\n".join(font_css))
        fontdir = root / "public" / "fonts"
        fontdir.mkdir(exist_ok=True)
        for url in set(re.findall(r"https[^'\"\s)]+", "\n".join(font_css))):
            if ".woff" in url:
                try:
                    dest = fontdir / url.split("/")[-1].split("?")[0]
                    dest.write_bytes(urllib.request.urlopen(url).read())
                except Exception: pass

def download(url):
    original = url.split("/v1/")[0]
    filename = original.split("/")[-1].replace("%7E", "~")
    # Serve resized, compressed copies of the client's original photos.
    if filename.lower().endswith((".jpg", ".jpeg")):
        fetch = original + "/v1/fit/w_1600,h_1200,q_82/" + filename
    else:
        fetch = original
    target = assets / filename
    if not target.exists():
        try:
            target.write_bytes(urllib.request.urlopen(fetch).read())
        except Exception:
            target.write_bytes(urllib.request.urlopen(original).read())
    return original, "/images/" + filename

with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
    for original, local in pool.map(download, urls):
        manifest[original] = local
(root / "asset-manifest.json").write_text(json.dumps(manifest, indent=2))
print(f"Downloaded {len(manifest)} original site assets")
print("Fonts:", [p.name for p in (root / "public" / "fonts").iterdir()])
print("Footer and contact source:", (source / "home.txt").read_text()[-7000:])
