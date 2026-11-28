import os, re
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse, unquote
from urllib.request import Request, urlopen

BASE = "https://vi-text-generator.vercel.app/"
HOST = urlparse(BASE).netloc

class Parser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = set()
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ("src", "href") and v:
                u = urljoin(BASE, v)
                if urlparse(u).netloc == HOST:
                    self.links.add(u)

with open("index.html", encoding="utf-8") as f:
    p = Parser()
    p.feed(f.read())

for u in sorted(p.links):
    path = unquote(urlparse(u).path).lstrip("/")
    if not path:
        continue
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    try:
        req = Request(u, headers={"User-Agent": "Mozilla/5.0"})
        with urlopen(req, timeout=30) as r:
            data = r.read()
        with open(path, "wb") as f:
            f.write(data)
        print("OK:", path, len(data), "bytes")
    except Exception as e:
        print("ERROR:", path, e)

print("Download finished")
