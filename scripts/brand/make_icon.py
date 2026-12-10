"""Raster assets for the AI Danville mark.

The generator below is the approved mark. Rerun from the repo root:

    python scripts/brand/make_icon.py

Requires Pillow and numpy. Poppins Bold and SemiBold live in scripts/brand/fonts/.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
FONT_DIR = Path(__file__).resolve().parent / "fonts"
G="#2F4A3A"; Y="#D9A23B"; BG="#F6F0E1"; S=1024
F=str(FONT_DIR / "Poppins-%s.ttf")
L,R=170,854
GAP=-10
def base(mode):
    if mode=='square': return Image.new('RGBA',(S,S),BG)
    if mode=='clear': return Image.new('RGBA',(S,S),(0,0,0,0))
    im=Image.new('RGBA',(S,S),(0,0,0,0)); m=Image.new('L',(S,S),0)
    ImageDraw.Draw(m).rounded_rectangle([0,0,S-1,S-1],180,fill=255)
    im.paste(Image.new('RGBA',(S,S),BG),(0,0),m); return im
def glyph(ch,sz):
    f=ImageFont.truetype(F%"Bold",sz); b=f.getbbox(ch)
    g=Image.new("L",(b[2]-b[0],b[3]-b[1]),0); ImageDraw.Draw(g).text((-b[0],-b[1]),ch,font=f,fill=255); return g
def make(out, mode="square", word=None):
    if word is None:
        word = G
    im=base(mode); d=ImageDraw.Draw(im)
    A=glyph("A",560); I=glyph("i",560)
    ah=A.size[1]; I=I.resize((round(I.size[0]*ah/I.size[1]),ah),Image.LANCZOS)
    tw=A.size[0]+GAP+I.size[0]
    sc=(R-L)/tw; A=A.resize((round(A.size[0]*sc),round(A.size[1]*sc)),Image.LANCZOS); I=I.resize((round(I.size[0]*sc),A.size[1]),Image.LANCZOS)
    h=A.size[1]; text="DANVILLE"
    def lay(sz):
        f=ImageFont.truetype(F%"SemiBold",sz); w=[d.textlength(c,font=f) for c in text]; bb=[f.getbbox(c) for c in text]
        return f,w,bb,(R-L-(sum(w[:-1])+bb[-1][2]-bb[0][0]))/7
    sz=40
    while lay(sz+1)[3]>22: sz+=1
    f,w,bb,g2=lay(sz); dh=f.getbbox("D")[3]-f.getbbox("D")[1]
    top=(S-(h+44+dh))//2; Ax=L; Ix=R-I.size[0]
    im.paste(Image.new("RGBA",A.size,Y),(Ax,top),A); im.paste(Image.new("RGBA",I.size,Y),(Ix,top),I)
    x=L-bb[0][0]; y=top+h+44-f.getbbox("D")[1]
    for c,ww in zip(text,w): d.text((x,y),c,font=f,fill=word); x+=ww+g2
    im.save(out)


GOLD = np.array([217, 162, 59], dtype=np.float32)
CREAM = np.array([246, 240, 225], dtype=np.float32)


def straighten_clear(im):
    """Glyph pastes land as premultiplied gold. Store straight alpha so edges stay gold."""
    arr = np.array(im.convert("RGBA")).astype(np.float32)
    alpha = arr[:, :, 3:4]
    rgb = arr[:, :, :3]
    coverage = alpha / 255.0
    premul = GOLD * coverage
    premul_dist = np.abs(rgb - premul).sum(axis=2)
    straight_dist = np.abs(rgb - GOLD).sum(axis=2)
    partial = (alpha[:, :, 0] > 0) & (alpha[:, :, 0] < 255)
    fix = partial & (premul_dist + 12 < straight_dist)
    rgb[fix] = GOLD
    arr[:, :, :3] = rgb
    # Drop dust pixels that are too faint to be a real edge.
    arr[alpha[:, :, 0] < 8] = 0
    return Image.fromarray(np.clip(np.rint(arr), 0, 255).astype(np.uint8), "RGBA")


def resize_rgba(im, size):
    """Resize straight-alpha RGBA without fringes from transparent pixels."""
    arr = np.array(im.convert("RGBA")).astype(np.float32)
    alpha = arr[:, :, 3:4] / 255.0
    premul = arr.copy()
    premul[:, :, :3] *= alpha
    premul_im = Image.fromarray(np.clip(np.rint(premul), 0, 255).astype(np.uint8), "RGBA")
    resized = np.array(premul_im.resize(size, Image.LANCZOS)).astype(np.float32)
    out_a = resized[:, :, 3:4]
    covered = out_a[:, :, 0] >= 8
    rgb = np.zeros_like(resized[:, :, :3])
    rgb[covered] = np.clip(resized[:, :, :3][covered] * 255.0 / out_a[:, :, 0][covered][:, None], 0, 255)
    resized[:, :, :3] = rgb
    resized[~covered] = 0
    return Image.fromarray(np.clip(np.rint(resized), 0, 255).astype(np.uint8), "RGBA")


def crop_alpha(im, pad=8):
    box = im.getbbox()
    if box is None:
        return im
    left, top, right, bottom = box
    left = max(0, left - pad)
    top = max(0, top - pad)
    right = min(im.width, right + pad)
    bottom = min(im.height, bottom + pad)
    return im.crop((left, top, right, bottom))


def straighten_colors(im, colors):
    """Snap antialiased edges back to straight brand colors."""
    arr = np.array(im.convert("RGBA")).astype(np.float32)
    alpha = arr[:, :, 3:4]
    rgb = arr[:, :, :3]
    coverage = alpha / 255.0
    partial = (alpha[:, :, 0] > 0) & (alpha[:, :, 0] < 255)
    best = np.full(alpha.shape[:2], 1e9)
    pick = np.full(alpha.shape[:2], -1)
    for index, color in enumerate(colors):
        dist = np.abs(rgb - color * coverage).sum(axis=2)
        better = partial & (dist < best)
        best = np.where(better, dist, best)
        pick = np.where(better, index, pick)
    for index, color in enumerate(colors):
        straight = np.abs(rgb - color).sum(axis=2)
        fix = (pick == index) & (best + 12 < straight)
        rgb[fix] = color
    arr[:, :, :3] = rgb
    arr[alpha[:, :, 0] < 8] = 0
    return Image.fromarray(np.clip(np.rint(arr), 0, 255).astype(np.uint8), "RGBA")


def write_dark_logo(brand):
    """Transparent mark: gold Ai, cream DANVILLE, for the dark theme."""
    clear_path = brand / "ai-clear-dark.png"
    make(clear_path, "clear", word="#F6F0E1")
    clear = straighten_colors(Image.open(clear_path), [GOLD, CREAM])
    clear.save(clear_path)
    return export_logo(clear, brand / "logo-dark.png")


def export_logo(clear, out, height=384):
    mark = crop_alpha(clear, 8)
    scale = height / mark.size[1]
    resized = resize_rgba(mark, (max(1, round(mark.size[0] * scale)), height))
    resized.save(out)
    return resized.size


def social(clear, out):
    """1200×630 share image: cream field, mark centered, oak Poppins tagline."""
    width, height = 1200, 630
    im = Image.new("RGB", (width, height), BG)
    mark = crop_alpha(clear, 0)
    target_h = 300
    scale = target_h / mark.size[1]
    mark = resize_rgba(mark, (round(mark.size[0] * scale), target_h))
    tag = "Get your AI freedom"
    draw = ImageDraw.Draw(im)
    size = 48
    font = ImageFont.truetype(F % "SemiBold", size)
    while draw.textlength(tag, font=font) > width - 140 and size > 28:
        size -= 1
        font = ImageFont.truetype(F % "SemiBold", size)
    bounds = font.getbbox(tag)
    text_w = draw.textlength(tag, font=font)
    text_h = bounds[3] - bounds[1]
    gap = 36
    block = mark.size[1] + gap + text_h
    top = (height - block) // 2
    im.paste(mark, ((width - mark.size[0]) // 2, top), mark)
    draw.text(
        ((width - text_w) / 2 - bounds[0], top + mark.size[1] + gap - bounds[1]),
        tag,
        font=font,
        fill=G,
    )
    im.save(out, "PNG")


def main():
    brand = ROOT / "public" / "brand"
    app = ROOT / "src" / "app"
    brand.mkdir(parents=True, exist_ok=True)

    make(brand / "ai-square.png", "square")
    make(brand / "ai-rounded.png", "rounded")
    make(brand / "ai-clear.png", "clear")
    clear = straighten_clear(Image.open(brand / "ai-clear.png"))
    clear.save(brand / "ai-clear.png")

    square = Image.open(brand / "ai-square.png").convert("RGB")

    # Next decodes the PNGs inside an ICO and requires RGBA.
    square.convert("RGBA").save(
        app / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    square.resize((512, 512), Image.LANCZOS).save(app / "icon.png", "PNG")
    square.resize((180, 180), Image.LANCZOS).save(app / "apple-icon.png", "PNG")
    square.resize((192, 192), Image.LANCZOS).save(brand / "icon-192.png", "PNG")
    square.resize((512, 512), Image.LANCZOS).save(brand / "icon-512.png", "PNG")

    logo_size = export_logo(clear, brand / "logo.png")
    dark_size = write_dark_logo(brand)
    social(clear, brand / "og.png")
    print("logo", logo_size)
    print("logo-dark", dark_size)


if __name__ == "__main__":
    main()
