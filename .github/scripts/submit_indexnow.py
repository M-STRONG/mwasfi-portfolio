from pathlib import Path
import json
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET


ROOT = Path(__file__).resolve().parents[2]
SITE_HOST = "mwasfi.com"
SITE_URL = f"https://{SITE_HOST}"
SITEMAP = ROOT / "sitemap.xml"
KEY_FILE = ROOT / "b219787828445c1f3b2877a00d989c26.txt"
INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow"
SITEMAP_NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"


def main():
    key = KEY_FILE.read_text(encoding="utf-8").strip()
    sitemap = ET.parse(SITEMAP)
    urls = [node.text for node in sitemap.iter(f"{SITEMAP_NS}loc") if node.text]
    payload = {
        "host": SITE_HOST,
        "key": key,
        "keyLocation": f"{SITE_URL}/{KEY_FILE.name}",
        "urlList": urls,
    }
    request = urllib.request.Request(
        INDEXNOW_ENDPOINT,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            print(f"IndexNow accepted {len(urls)} URLs (HTTP {response.status}).")
    except urllib.error.HTTPError as error:
        print(f"IndexNow notification failed (HTTP {error.code}): {error.read().decode('utf-8', errors='replace')}")
        raise


if __name__ == "__main__":
    main()
