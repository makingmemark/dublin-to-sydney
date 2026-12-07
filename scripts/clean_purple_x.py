#!/usr/bin/env python3
"""
Re-encode FLV → MP4 while inpainting the burned-in purple diagonal “X”
watermark present in the 2004 source FLVs.

The X is geometric (corner-to-corner diagonals). We always clear a thin
geometric core and also clear purple-ish pixels in a slightly wider band.
"""

from __future__ import annotations

import argparse
import json
import subprocess
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import cv2
import numpy as np


def probe(path: Path) -> tuple[int, int, float]:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "quiet",
            "-print_format",
            "json",
            "-show_streams",
            "-show_format",
            str(path),
        ],
        text=True,
    )
    meta = json.loads(out)
    w = h = None
    fps = 25.0
    for s in meta.get("streams", []):
        if s.get("codec_type") == "video":
            w, h = int(s["width"]), int(s["height"])
            rate = s.get("r_frame_rate") or s.get("avg_frame_rate") or "25/1"
            if "/" in rate:
                a, b = rate.split("/")
                fps = float(a) / float(b) if float(b) else 25.0
            else:
                fps = float(rate) or 25.0
            break
    if not w or not h:
        raise RuntimeError(f"no video stream: {path}")
    return w, h, fps


def diagonal_mask(h: int, w: int, thickness: int) -> np.ndarray:
    mask = np.zeros((h, w), np.uint8)
    cv2.line(mask, (0, 0), (w - 1, h - 1), 255, thickness)
    cv2.line(mask, (w - 1, 0), (0, h - 1), 255, thickness)
    return mask


def clean_frame(img: np.ndarray) -> np.ndarray:
    h, w = img.shape[:2]
    # Sources are typically 320x240. The trial watermark is a thin magenta X.
    # Use a thin geometric core (avoids grey “scar” X on detailed scenes) plus
    # magenta pixels in a wider diagonal band.
    core = diagonal_mask(h, w, thickness=2)
    band = diagonal_mask(h, w, thickness=8)

    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    purple = cv2.inRange(hsv, np.array([125, 40, 50]), np.array([170, 255, 255]))
    b, g, r = cv2.split(img.astype(np.int16))
    # Magenta: R≈B and both above G (excludes pure red track / maroon bodywork)
    magenta = (
        (r > 70) & (b > 70) & (np.abs(r - b) < 60) & (g + 30 < r) & (g + 30 < b)
    ).astype(np.uint8) * 255
    color = cv2.bitwise_or(purple, magenta)

    mask = cv2.bitwise_or(core, cv2.bitwise_and(color, band))
    mask = cv2.dilate(mask, np.ones((2, 2), np.uint8), iterations=1)

    return cv2.inpaint(img, mask, 3, cv2.INPAINT_TELEA)


def process_one(flv: Path, mp4: Path) -> str:
    w, h, fps = probe(flv)
    frame_bytes = w * h * 3
    mp4.parent.mkdir(parents=True, exist_ok=True)
    tmp = mp4.with_suffix(".tmp.mp4")

    dec = subprocess.Popen(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            str(flv),
            "-f",
            "rawvideo",
            "-pix_fmt",
            "bgr24",
            "-",
        ],
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    # Two-step encode avoids stdin broken-pipe races under parallel load:
    # 1) write cleaned rawvideo → silent H.264
    # 2) mux original audio onto it
    silent = mp4.with_suffix(".silent.tmp.mp4")
    enc = subprocess.Popen(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "bgr24",
            "-s",
            f"{w}x{h}",
            "-r",
            f"{fps}",
            "-i",
            "-",
            "-an",
            "-c:v",
            "libx264",
            "-preset",
            "fast",
            "-crf",
            "22",
            "-pix_fmt",
            "yuv420p",
            str(silent),
        ],
        stdin=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )

    assert dec.stdout is not None and enc.stdin is not None
    frames = 0
    try:
        while True:
            data = dec.stdout.read(frame_bytes)
            if not data or len(data) < frame_bytes:
                break
            img = np.frombuffer(data, dtype=np.uint8).reshape((h, w, 3)).copy()
            cleaned = clean_frame(img)
            try:
                enc.stdin.write(cleaned.tobytes())
            except BrokenPipeError as e:
                enc_err = enc.stderr.read().decode("utf-8", "replace") if enc.stderr else ""
                raise RuntimeError(f"encoder pipe broke after {frames} frames: {enc_err[:400]}") from e
            frames += 1
        enc.stdin.close()
        dec_err = dec.stderr.read().decode("utf-8", "replace") if dec.stderr else ""
        enc_err = enc.stderr.read().decode("utf-8", "replace") if enc.stderr else ""
        dec_rc = dec.wait()
        enc_rc = enc.wait()
        if frames == 0:
            raise RuntimeError(f"decode produced 0 frames ({dec_rc}): {dec_err[:400]}")
        if enc_rc != 0:
            raise RuntimeError(f"encode failed ({enc_rc}): {enc_err[:400]}")

        mux = subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(silent),
                "-i",
                str(flv),
                "-map",
                "0:v:0",
                "-map",
                "1:a:0?",
                "-c:v",
                "copy",
                "-c:a",
                "aac",
                "-b:a",
                "128k",
                "-shortest",
                "-movflags",
                "+faststart",
                str(tmp),
            ],
            capture_output=True,
            text=True,
        )
        if mux.returncode != 0:
            raise RuntimeError(f"mux failed ({mux.returncode}): {mux.stderr[:400]}")
        tmp.replace(mp4)
        return f"ok frames={frames} {flv.name}"
    except Exception:
        if tmp.exists():
            tmp.unlink()
        raise
    finally:
        if silent.exists():
            silent.unlink(missing_ok=True)
        if dec.poll() is None:
            dec.kill()
        if enc.poll() is None:
            enc.kill()


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument(
        "--root",
        type=Path,
        default=Path("public/media/videos"),
        help="videos root containing .flv files",
    )
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--only", type=str, default="", help="substring filter on path")
    args = ap.parse_args()

    flvs = sorted(args.root.rglob("*.flv"))
    if args.only:
        flvs = [p for p in flvs if args.only in str(p)]
    if args.limit:
        flvs = flvs[: args.limit]

    jobs = [(flv, flv.with_suffix(".mp4")) for flv in flvs]
    print(f"cleaning {len(jobs)} videos with {args.workers} workers", flush=True)

    ok = fail = 0
    with ProcessPoolExecutor(max_workers=args.workers) as ex:
        futs = {ex.submit(process_one, flv, mp4): flv for flv, mp4 in jobs}
        for fut in as_completed(futs):
            flv = futs[fut]
            try:
                msg = fut.result()
                ok += 1
                print(f"[{ok+fail}/{len(jobs)}] {msg}", flush=True)
            except Exception as e:
                fail += 1
                print(f"[{ok+fail}/{len(jobs)}] FAIL {flv}: {e}", flush=True)

    print(f"done ok={ok} fail={fail}", flush=True)
    return 0 if fail == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
