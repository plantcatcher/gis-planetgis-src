# -*- coding: utf-8 -*-
"""把电影海报 JPG 批量转为 WebP（scripts/convert_posters_webp.py）

背景：oscar-best-film/data/posters（324 张，18 MB）与 douban-top250/data/posters
（250 张，6.4 MB）是地图页按需懒加载的图片，JPG 体积偏大。这里统一：
- 最长边超过 500px 的等比缩到 500px（LANCZOS），小图不放大
- WebP quality=78, method=6；实测 oscar 18.1→9.9 MB，douban 6.4→5.2 MB
- 同步改写 films.json / movies.json / markets.json 里 posters/NNN.jpg → .webp
  （纯文本替换，保留原 1 空格缩进格式），再删除旧 .jpg（git 跟踪文件）

用法（幂等：已是 .webp 的条目会跳过）：
    python3 scripts/convert_posters_webp.py
需要 Pillow（本机在 user site，不能加 -I）。
"""
import json
import os
import re
import sys

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAPS = os.path.join(ROOT, "public", "maps")
QUALITY = 78
MAX_SIDE = 500

# (数据 JSON, 海报目录)
TARGETS = [
    ("oscar-best-film/data/films.json", "oscar-best-film/data/posters"),
    ("douban-top250/data/movies.json", "douban-top250/data/posters"),
    ("douban-top250/data/markets.json", "douban-top250/data/posters"),
]
REF_RE = re.compile(r"(/data/posters/(\d+)\.jpg)")


def convert_dir(pdir):
    before = after = 0
    for fn in sorted(os.listdir(pdir)):
        if not fn.lower().endswith(".jpg"):
            continue
        src = os.path.join(pdir, fn)
        dst = os.path.join(pdir, os.path.splitext(fn)[0] + ".webp")
        before += os.path.getsize(src)
        if os.path.exists(dst):
            after += os.path.getsize(dst)
            continue
        im = Image.open(src)
        if im.mode != "RGB":
            im = im.convert("RGB")
        w, h = im.size
        if max(w, h) > MAX_SIDE:
            s = MAX_SIDE / max(w, h)
            im = im.resize((max(1, round(w * s)), max(1, round(h * s))), Image.LANCZOS)
        im.save(dst, "WEBP", quality=QUALITY, method=6)
        # 校验可解码后才删源文件
        with Image.open(dst) as chk:
            chk.load()
        after += os.path.getsize(dst)
    return before, after


def rewrite_json(rel):
    path = os.path.join(MAPS, rel)
    with open(path, encoding="utf-8") as f:
        raw = f.read()
    new, n = REF_RE.subn(lambda m: m.group(1)[:-4] + ".webp", raw)
    if n and new != raw:
        json.loads(new)  # 语法校验
        with open(path, "w", encoding="utf-8") as f:
            f.write(new)
    return n


def main():
    for rel, pdir_rel in TARGETS:
        pdir = os.path.join(MAPS, pdir_rel)
        before, after = convert_dir(pdir)
        n = rewrite_json(rel)
        # 引用已全部改写为 .webp 后再删旧 jpg
        refs = set()
        with open(os.path.join(MAPS, rel), encoding="utf-8") as f:
            refs.update(int(x) for x in re.findall(r"/data/posters/(\d+)\.webp", f.read()))
        removed = 0
        for fn in sorted(os.listdir(pdir)):
            if fn.lower().endswith(".jpg"):
                stem = os.path.splitext(fn)[0]
                if stem.isdigit() and int(stem) in refs:
                    os.remove(os.path.join(pdir, fn))
                    removed += 1
        print(f"{rel}: json refs rewritten {n}, jpg removed {removed}, {before/1e6:.2f} MB -> {after/1e6:.2f} MB")


if __name__ == "__main__":
    sys.exit(main())
