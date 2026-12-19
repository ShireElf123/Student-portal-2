#!/usr/bin/env python3
"""In-place JPEG/PNG shrink for Wonderland art. Keeps paths and formats."""
from __future__ import annotations

import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
CONVERT = shutil.which("convert") or "convert"

# Display-aware max edges. 2–3× typical on-screen size.
RULES: list[tuple[str, int | None, int]] = [
    # glob, max_edge or None, jpeg quality
    ("games/*.jpg", 480, 80),
    ("covers/*.jpg", 512, 80),
    ("playhouse/*.jpg", 512, 80),
    ("toys/*.jpg", 512, 80),
    ("safari/*.jpg", 512, 80),
    ("worlds/*.jpg", 800, 80),
    ("art/places/*.jpg", 1280, 80),
    ("art/home/*.jpg", 1280, 80),
    ("spreads/*.jpg", 1024, 74),
    ("cast/*.jpg", 512, 80),
]

PNG_MAX = [
    ("games/*.png", 480),
    ("art/icons/*.png", 192),
    ("art/home/*.png", 256),
    ("art/characters/*.png", 512),
    ("cast/*.png", 512),
]


def identify_wh(path: Path) -> tuple[int, int]:
    out = subprocess.check_output(["identify", "-format", "%w %h", str(path)], text=True)
    w, h = out.split()
    return int(w), int(h)


def convert_jpeg(src: Path, dest: Path, max_edge: int | None, quality: int) -> None:
    args = [CONVERT, str(src)]
    if max_edge:
        args += [f"-resize", f"{max_edge}x{max_edge}>"]
    args += [
        "-strip",
        "-interlace",
        "Plane",
        "-quality",
        str(quality),
        "-sampling-factor",
        "4:2:0",
        str(dest),
    ]
    subprocess.check_call(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def convert_png(src: Path, dest: Path, max_edge: int | None) -> None:
    args = [CONVERT, str(src)]
    if max_edge:
        args += ["-resize", f"{max_edge}x{max_edge}>"]
    args += [
        "-strip",
        "-define",
        "png:compression-level=9",
        "-define",
        "png:compression-filter=5",
        str(dest),
    ]
    subprocess.check_call(args, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def maybe_replace(src: Path, tmp: Path, min_save: float = 0.08) -> str:
    before = src.stat().st_size
    after = tmp.stat().st_size
    if after <= 0 or after >= before * (1 - min_save):
        tmp.unlink(missing_ok=True)
        return "skip"
    tmp.replace(src)
    return f"{before}->{after}"


def run() -> None:
    saved = 0
    changed = 0
    skipped = 0
    with tempfile.TemporaryDirectory() as td:
        tmpdir = Path(td)
        for glob, max_edge, quality in RULES:
            for src in sorted(PUBLIC.glob(glob)):
                tmp = tmpdir / src.name
                try:
                    convert_jpeg(src, tmp, max_edge, quality)
                    result = maybe_replace(src, tmp)
                except subprocess.CalledProcessError:
                    result = "fail"
                    tmp.unlink(missing_ok=True)
                if result.startswith("skip") or result == "fail":
                    skipped += 1
                else:
                    changed += 1
                    a, b = result.split("->")
                    saved += int(a) - int(b)
                    print(f"jpg {src.relative_to(PUBLIC)} {result}")
        for glob, max_edge in PNG_MAX:
            for src in sorted(PUBLIC.glob(glob)):
                tmp = tmpdir / src.name
                try:
                    convert_png(src, tmp, max_edge)
                    result = maybe_replace(src, tmp, min_save=0.05)
                except subprocess.CalledProcessError:
                    result = "fail"
                    tmp.unlink(missing_ok=True)
                if result.startswith("skip") or result == "fail":
                    skipped += 1
                else:
                    changed += 1
                    a, b = result.split("->")
                    saved += int(a) - int(b)
                    print(f"png {src.relative_to(PUBLIC)} {result}")
    print(f"changed={changed} skipped={skipped} saved_bytes={saved}")


if __name__ == "__main__":
    run()
