# Copyright © 2026 Devin B. Royal. All Rights Reserved.
"""Generate branded static PNGs for every projects.json image path.
The live site's image generator returns 500 for all of these; shipping real
static files at the same paths fixes the explorer cards."""
import json, os, textwrap
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(BASE, "projects", "projects.json")))

def font(sz, bold=True):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, sz)

PALETTE = [(41,182,246), (139,124,255), (46,230,107), (255,176,66)]
made = 0
for proj in d["projects"]:
    rel = proj.get("image")
    if not rel:
        continue
    local = os.path.join(BASE, "projects", rel)
    os.makedirs(os.path.dirname(local), exist_ok=True)
    name = proj.get("name") or os.path.splitext(os.path.basename(rel))[0]
    cat = proj.get("category") or "JAVA1KIND Project"
    accent = PALETTE[abs(hash(proj.get("id",""))) % len(PALETTE)]
    W, H = 800, 450
    img = Image.new("RGB", (W, H), (11, 11, 20))
    dr = ImageDraw.Draw(img)
    for x in range(W):
        t = x / W
        c = tuple(int(accent[i] * (1 - t) + (20, 20, 34)[i] * t) for i in range(3))
        dr.line([(x, 0), (x, 12)], fill=c)
    dr.text((48, 52), "JAVA1KIND\u2122", font=font(30), fill=(255, 255, 255))
    dr.text((48, 96), cat.upper(), font=font(19, False), fill=(154, 154, 181))
    y = 168
    for line in textwrap.wrap(name, width=24)[:3]:
        dr.text((48, y), line, font=font(44), fill=(240, 240, 250)); y += 56
    dr.line([(48, H - 84), (W - 48, H - 84)], fill=(52, 52, 74), width=2)
    dr.text((48, H - 62), "Original enterprise software by Devin B. Royal", font=font(19, False), fill=(154, 154, 181))
    img.save(local)
    made += 1
print("generated", made, "project images")
# Copyright © 2026 Devin B. Royal. All Rights Reserved.
