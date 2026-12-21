from html.parser import HTMLParser
from pathlib import Path
import json
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parents[2]
POSTS = ROOT / "posts"
OUTPUT = ROOT / "content/journal-posts.json"
SITEMAP = ROOT / "sitemap.xml"
SITE_URL = "https://mwasfi.com"
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"
ET.register_namespace("", SITEMAP_NS)


class PostParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = "en"
        self.meta = {}
        self.title = ""
        self.summary = ""
        self.image = ""
        self._capture = None
        self._chunks = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = "ar" if attrs.get("lang", "en").lower().startswith("ar") else "en"
        if tag == "meta":
            key = attrs.get("name", "").lower()
            if key:
                self.meta[key] = attrs.get("content", "").strip()
        if tag == "img" and not self.image and "entry-hero" in attrs.get("class", "").split():
            self.image = attrs.get("src", "").strip()
        if tag == "h1" and "entry-title" in attrs.get("class", "").split():
            self._capture = "title"
            self._chunks = []
        elif tag == "p" and "entry-summary" in attrs.get("class", "").split():
            self._capture = "summary"
            self._chunks = []

    def handle_endtag(self, tag):
        if (tag == "h1" and self._capture == "title") or (tag == "p" and self._capture == "summary"):
            value = " ".join("".join(self._chunks).split())
            if self._capture == "title":
                self.title = value
            else:
                self.summary = value
            self._capture = None

    def handle_data(self, data):
        if self._capture:
            self._chunks.append(data)


def collect_posts():
    posts = []
    for path in sorted(POSTS.rglob("*.html")):
        if path.name.upper() == "ARTICLE-TEMPLATE.HTML":
            continue
        parser = PostParser()
        parser.feed(path.read_text(encoding="utf-8"))
        title = parser.title or parser.meta.get("title", "")
        summary = parser.summary or parser.meta.get("description", "")
        if not title or title.lower() == "article title" or not summary or "write " in summary.lower():
            continue
        image = parser.image
        if image and not image.startswith(("http://", "https://", "/")):
            image = (path.parent / image).resolve().relative_to(ROOT).as_posix()
        posts.append({
            "path": path.relative_to(ROOT).as_posix(),
            "lang": parser.lang,
            "title": title,
            "summary": summary,
            "category": parser.meta.get("journal:category", "").strip() or ("Field notes" if parser.lang == "en" else "مقالات"),
            "tags": " ".join(parser.meta.get("journal:tags", "").split()),
            "image": image,
        })
    return posts


def write_sitemap(posts):
    project_ids = json.loads((ROOT / "content/project-details.json").read_text(encoding="utf-8"))
    urls = ["/", "/index-ar.html", "/blog.html", "/blog-ar.html"]
    urls.extend(f"/{post['path']}" for post in posts)
    for project_id in project_ids:
        urls.append(f"/journal-entry.html?id={project_id}")
        urls.append(f"/journal-entry.html?id={project_id}&lang=ar")

    root = ET.Element(f"{{{SITEMAP_NS}}}urlset")
    for url in urls:
        location = ET.SubElement(root, f"{{{SITEMAP_NS}}}url")
        ET.SubElement(location, f"{{{SITEMAP_NS}}}loc").text = f"{SITE_URL}{url}"
    ET.indent(root, space="  ")
    SITEMAP.write_text('<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding="unicode") + "\n", encoding="utf-8")


def main():
    posts = collect_posts()
    OUTPUT.write_text(json.dumps(posts, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    write_sitemap(posts)
    print(f"Generated {OUTPUT.name} with {len(posts)} article pages and refreshed {SITEMAP.name}.")


if __name__ == "__main__":
    main()
