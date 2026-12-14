#!/usr/bin/env python3
"""Ping IndexNow (Bing, Yandex and the other IndexNow engines) with the URLs whose data changed in the last build.

build_prices.py writes data/indexnow_urls.json; run this after the deploy, so the engines fetch the new pages.
The key file is served at https://savingrabbit.com/<key>.txt (written into site/ by the build).

    python3 indexnow.py            # ping, if the last build changed anything
    python3 indexnow.py --dry-run  # print the payload, send nothing

Standard library only. Apache License 2.0.
"""
import json, os, sys, urllib.error, urllib.request
from build_prices import BASE, DATA, INDEXNOW_KEY, UA

ENDPOINT = "https://api.indexnow.org/indexnow"  # shared by every IndexNow engine
MAX_URLS = 10000  # IndexNow's per-request limit

def payload(urls):
    return {"host": BASE.split("//", 1)[1], "key": INDEXNOW_KEY, "keyLocation": f"{BASE}/{INDEXNOW_KEY}.txt",
            "urlList": [u for u in urls if u.startswith(BASE + "/")][:MAX_URLS]}

def main():
    path = os.path.join(DATA, "indexnow_urls.json")
    urls = json.load(open(path))["urls"] if os.path.exists(path) else []
    if not urls:
        print("indexnow: nothing changed in the last build", file=sys.stderr)
        return 0
    body = payload(urls)
    if "--dry-run" in sys.argv:
        print(json.dumps(body, indent=1))
        return 0
    req = urllib.request.Request(ENDPOINT, data=json.dumps(body).encode(), method="POST",
                                 headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print(f"indexnow: {r.status} for {len(body['urlList'])} URLs", file=sys.stderr)
    except urllib.error.HTTPError as e:  # 403 = key file not reachable yet, 422 = URL not on this host
        print(f"indexnow: HTTP {e.code} {e.read()[:200]!r}", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    assert payload([f"{BASE}/prices/", "https://example.com/x"])["urlList"] == [f"{BASE}/prices/"]
    sys.exit(main())
