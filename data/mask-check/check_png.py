#!/usr/bin/env python3
"""Audit the five fictional PNGs next to this file. Python 3.8+, no dependencies.

Run python check_png.py for a readable report or add --json for the complete
measurements. This narrow reader expects the lab's 8-bit RGBA PNG files and
known coordinates. It cannot locate text or certify an arbitrary screenshot.
"""
from collections import Counter
from hashlib import sha256
from pathlib import Path
import argparse
import json
import struct
import sys
import zlib

ROOT = Path(__file__).resolve().parent
MASK = bytes.fromhex("14151bff")
FULL = (72, 90, 316, 36)
SHORT = (96, 90, 292, 36)
STRIP = (72, 90, 24, 36)


def require(ok, problem):
    if not ok:
        raise ValueError(problem)


def digest(data):
    return sha256(data).hexdigest()


def decode(raw, width, height):
    """Undo PNG row filters. Each pixel in these five fixtures has four channels."""
    stride = 4 * width
    expected = (stride + 1) * height
    stream = zlib.decompressobj()
    rows = stream.decompress(raw, expected + 1)
    require(stream.eof and not stream.unused_data and len(rows) == expected, "Invalid image data")
    previous = bytearray(stride)
    result = bytearray()
    for y in range(height):
        pos = y * (stride + 1)
        kind = rows[pos]
        require(0 <= kind <= 4, "Unknown row filter")
        row = bytearray(rows[pos+1:pos+1+stride])
        if kind:
            for i in range(stride):
                left = row[i-4] if i >= 4 else 0
                above = previous[i]
                if kind == 1:
                    delta = left
                elif kind == 2:
                    delta = above
                elif kind == 3:
                    delta = (left + above) // 2
                else:
                    corner = previous[i-4] if i >= 4 else 0
                    guess = left + above - corner
                    a, b, c = abs(guess-left), abs(guess-above), abs(guess-corner)
                    delta = left if a <= b and a <= c else above if b <= c else corner
                row[i] = (row[i] + delta) & 255
        result.extend(row)
        previous = row
    return bytes(result)


def read_png(name, shape, export=False):
    with (ROOT/name).open("rb") as stream:
        raw = stream.read(2**21)
    require(len(raw) < 2**21 and raw.startswith(b"\x89PNG\r\n\x1a\n"), "Unexpected lab PNG")
    pos, types, packed, tags = 8, [], bytearray(), {}
    while pos < len(raw):
        require(pos + 12 <= len(raw), "Truncated chunk")
        size, tag = struct.unpack_from(">I4s", raw, pos)
        end = pos + 8 + size
        require(end+4 <= len(raw), "Invalid chunk length")
        payload = raw[pos+8:end]
        crc, = struct.unpack_from(">I", raw, end)
        require(crc == zlib.crc32(tag+payload), "Chunk checksum failed")
        pos = end+4
        types.append(tag.decode("ascii"))
        if tag == b"IHDR":
            require(payload == struct.pack(">IIBBBBB", *shape, 8, 6, 0, 0, 0), "Expected noninterlaced RGBA8")
        elif tag == b"IDAT":
            packed.extend(payload)
        elif tag == b"eXIf":
            # The card uses one little-endian TIFF entry, ImageDescription (270).
            header = struct.unpack_from("<2sHIHHHIII", payload)
            require(header == (b"II", 42, 8, 1, 270, 2, 11, 26, 0) and
                    payload[26:] == b"LAB-EXIF-7\0", "Unexpected EXIF fixture")
            tags["ImageDescription"] = "LAB-EXIF-7"
        elif tag == b"tEXt":
            require(payload == b"Comment\0LAB-TEXT-7", "Unexpected comment fixture")
            tags["Comment"] = "LAB-TEXT-7"
        elif tag == b"IEND":
            require(not payload and pos == len(raw), "Data at or after IEND")
            break
    expected = ["IHDR"] + (["eXIf", "tEXt"] if name == "card.png" else [])
    expected += ["IDAT"] * types.count("IDAT") + ["IEND"]
    require(types == expected and packed, "Unexpected PNG structure in " + name)
    if export:
        require(not tags and all(token not in raw for token in (b"LAB-EXIF-7", b"LAB-TEXT-7")),
                "Test tag retained")
    rgba = decode(packed, *shape)
    return rgba, dict(bytes=len(raw), sha256=digest(raw), dimensions=shape, rgba_sha256=digest(rgba),
                      chunks=dict(Counter(types)), crc_ok=True, bytes_after_IEND=0, metadata=tags)


def addresses(width, box):
    x, y, w, h = box
    for j in range(y, y+h):
        yield from range(j*width+x, j*width+x+w)


def check_area(before, after, width, box, field):
    """The target text lies on a known pure white background in each test image."""
    x, y, w, h = box
    inside = set(addresses(width, box))
    ring = set(addresses(width, (x-1, y-1, w+2, h+2))) - inside
    pixels = lambda data, i: data[4*i:4*i+4]
    solid = sum(pixels(after, i) == MASK for i in inside)
    identical = sum(pixels(before, i) == pixels(after, i) for i in ring)
    require(solid == w*h, "Mask color or opacity mismatch")
    require(identical == len(ring), "The one-pixel border changed")
    ink = {i for i in addresses(width, field) if pixels(before, i) != b"\xff"*4}
    require(ink, "No text pixels in source field")
    xs, ys = [i % width for i in ink], [i // width for i in ink]
    retained = sum(pixels(before, i) == pixels(after, i) for i in ink)
    return dict(mask_xywh=box, solid_pixels=solid, ring_pixels=len(ring), unchanged_ring=identical,
                field_xywh=field, nonwhite_source_pixels=len(ink), surviving_source_pixels=retained,
                source_ink_bounds_xywh=[min(xs),min(ys),max(xs)-min(xs)+1,max(ys)-min(ys)+1])


def compare(source, export, shape, regions):
    old, old_info = read_png(source, shape)
    new, new_info = read_png(export, shape, export=True)
    measures = {label: check_area(old, new, shape[0], box, field) for label, box, field in regions}
    # The lab rectangles are disjoint. Additional marks in Harbor may change other pixels.
    all_changes = sum(a != b for a, b in zip(memoryview(old).cast("I"), memoryview(new).cast("I")))
    selected = set()
    for _, box, _ in regions:
        selected.update(addresses(shape[0], box))
    in_changes = sum(old[i*4:i*4+4] != new[i*4:i*4+4] for i in selected)
    report = dict(source=source, export=export, masks=measures, selected=len(selected),
                  changes_outside_masks=all_changes-in_changes)
    if source == "card.png":
        require(all_changes == in_changes, "Unexpected changes outside card mask")
        strip = list(addresses(shape[0], STRIP))
        same = sum(old[i*4:i*4+4] == new[i*4:i*4+4] for i in strip)
        report["strip"] = dict(xywh=STRIP, pixels=len(strip), unchanged=same)
        expected = 0 if export == "covered.png" else len(strip)
        require(same == expected, "Unexpected retained strip")
    if export == "missed.png":
        require(measures["email"]["surviving_source_pixels"] == 176, "Unexpected partial coverage")
    else:
        require(all(m["surviving_source_pixels"] == 0 for m in measures.values()), "Text pixels unchanged")
    return report, {source: old_info, export: new_info}


def audit():
    images, runs = {}, []
    fields = [("email", (73,267,300,37), (63,260,370,52)),
              ("preview", (489,267,374,37), (467,260,496,52))]
    for source, output, size, targets in [
            ("harbor.png", "issue.png", (1440,912), fields),
            ("card.png", "covered.png", (464,184), [("email", FULL, (40,82,384,52))]),
            ("card.png", "missed.png", (464,184), [("email", SHORT, (40,82,384,52))])]:
        stats, files = compare(source, output, size, targets)
        runs.append(stats)
        images.update(files)
    return {"units":"pixels", "rectangles":"x,y,width,height from top left, right and bottom excluded",
            "expected_RGBA":"#14151bff", "images":images, "comparisons":runs}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="Show hashes, fields, chunks and counts")
    args = parser.parse_args()
    result = audit()
    if args.json:
        print(json.dumps(result, indent=2))
        return
    for name, props in result["images"].items():
        print(name, props["chunks"], "EXIF" if "eXIf" in props["chunks"] else "no EXIF")
    for run in result["comparisons"]:
        print(run["export"], run["selected"], "solid mask pixels")
        for field, entry in run["masks"].items():
            print(" ", field, entry["unchanged_ring"], "unchanged ring pixels,",
                  entry["surviving_source_pixels"], "of", entry["nonwhite_source_pixels"],
                  "nonwhite source pixels still identical")
        if "strip" in run:
            print(" ", run["strip"]["unchanged"], "of", run["strip"]["pixels"], "strip pixels unchanged")
    print("Expected behavior reproduced. The partial mask leaves the first character visible.")


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, struct.error, zlib.error) as exc:
        sys.exit("PNG check failed. " + (exc.strerror if isinstance(exc, OSError) else str(exc)))
