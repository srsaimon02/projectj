"""Download every ESCO job (name, description, skills) and the official O*NET matching table.

Usage:  python3 scripts/fetch_esco.py path/to/esco_dir     (takes about 15 minutes, no key needed)
"""
import json
import sys
import urllib.request
from pathlib import Path

OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)
API = "https://ec.europa.eu/esco/api/search?type=occupation&language=en&selectedVersion=v1.2.1&full=true&limit=50&offset="
CROSSWALK = "https://esco.ec.europa.eu/system/files/2023-08/ONET_%28Occupations%29_0_updated.csv"

occupations = {}
page = 0
while True:
    with urllib.request.urlopen(API + str(page), timeout=180) as response:
        data = json.load(response)
    for r in data["_embedded"]["results"]:
        links = r["_links"]
        occupations[r["uri"]] = {
            "name": r["preferredLabel"].get("en", r["title"]),
            "alt": r.get("alternativeLabel", {}).get("en", []),
            "description": r.get("description", {}).get("en", {}).get("literal", ""),
            "code": r["code"],
            "essential": [s["title"] for s in links.get("hasEssentialSkill", [])],
            "optional": [s["title"] for s in links.get("hasOptionalSkill", [])],
        }
    page += 1
    print(f"{len(occupations)} of {data['total']}")
    if page * 50 >= data["total"]:
        break

(OUT / "occupations.json").write_text(json.dumps(occupations, ensure_ascii=False), encoding="utf-8")
urllib.request.urlretrieve(CROSSWALK, OUT / "crosswalk.csv")
