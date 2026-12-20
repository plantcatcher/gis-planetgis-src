#!/usr/bin/env python3
"""从本机安装的 Python opencc 字典生成 src/lib/hant-dict.json。

用法：python3 scripts/gen-hant-dict.py
字典来源：site-packages 下 opencc/dictionary/*.txt：
  - s2twp（简 → 台繁）：STPhrases / STCharacters / TWPhrases / TWVariants
  - tw2sp（台繁 → 简，仅用于站内搜索查询归一）：TWPhrasesRev / TWVariantsRevPhrases /
    TWVariantsRev / TSPhrases / TSCharacters
"""
import json
from pathlib import Path

import opencc

OUT = Path(__file__).resolve().parent.parent / "src" / "lib" / "hant-dict.json"
BASE = Path(opencc.__file__).resolve().parent / "dictionary"

FILES = [
    ("STPhrases.txt", "stPhrases"),
    ("STCharacters.txt", "stChars"),
    ("TWPhrases.txt", "twPhrases"),
    ("TWVariants.txt", "twVariants"),
    ("TWPhrasesRev.txt", "twPhrasesRev"),
    ("TWVariantsRevPhrases.txt", "twVariantsRevPhrases"),
    ("TWVariantsRev.txt", "twVariantsRev"),
    ("TSPhrases.txt", "tsPhrases"),
    ("TSCharacters.txt", "tsChars"),
]

out = {}
for name, key in FILES:
    d = {}
    for line in (BASE / name).read_text(encoding="utf-8").splitlines():
        if not line:
            continue
        k, v = line.split("\t")
        # 多候选取第一个（与 opencc-python 的 findMatch 一致）
        d[k] = v.split(" ")[0]
    out[key] = d
    print(f"{name}: {len(d)}")

OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
print(f"-> {OUT} ({OUT.stat().st_size / 1024:.1f} KB)")
