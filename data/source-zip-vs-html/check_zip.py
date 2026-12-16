#!/usr/bin/env python3
"""Compare one or more original GitHub source ZIPs with the release HTML sizes.

Download the Source code (zip) assets for technology1521/commit-vinyl v1.3.0,
technology1521/frame-delta v1.1.0 or technology1521/prompt-race v1.3.0.
You may rename the ZIPs. This script reads only the local files you specify.
It uses the Python standard library and never opens or extracts ZIP members.

Example (Python 3.7+)
  python check_zip.py frame-delta-1.1.0.zip commit-vinyl-1.3.0.zip
  python check_zip.py prompt-race-1.3.0.zip

The image share counts compressed documentation and example images divided
by the entire ZIP size, including ZIP headers. Icons used at first open are
listed separately. Release HTML sizes are fixed measurements from results.csv.
That table also reports tracked and first-open bytes. files.csv lists each
tracked file, its purpose, its sizes before and after compression, and hashes.
"""

import argparse
import hashlib
import io
from pathlib import Path
import sys
from zipfile import BadZipFile, ZipFile

# Git commit -> repository, tag, measured HTML bytes, app icon, original tag ZIP SHA-256.
RELEASES = {
    "564466c0e8d9e29fefef920a76bde1ea049694d6": (
        "commit-vinyl", "v1.3.0", 60872, "record.svg",
        "74b4ae210f0ee64ae5f969a218f7dfd1e19fed6334642af42ac38bb250eda1a4"),
    "f025b965f8bb0244b9212c0e55c039f431d80793": (
        "frame-delta", "v1.1.0", 56280, "mark.svg",
        "7f3511a6ffab80b84407dd5e72139e2b1d392c3233251e6fe93c408530e1d807"),
    "f979d07a163e95f129388187ce719c023d4adc38": (
        "prompt-race", "v1.3.0", 100683, None,
        "72c90936c9f9f43aec6ae810d0f51476af19f5648efa8b82cf5f57e01e0399ac"),
}


def report(path):
    if str(path).startswith(("//", "\\\\")) or not path.is_file():
        raise ValueError("Pass a regular local ZIP file.")
    # All three measured archives are smaller than 325,000 bytes.
    with path.open("rb") as stream:
        data = stream.read(1024 * 1024)
    digest = hashlib.sha256(data).hexdigest()
    if len(data) == 1024 * 1024 or not any(r[-1] == digest for r in RELEASES.values()):
        raise ValueError("Unrecognized bytes. Use an original tag ZIP listed in --help. "
                         "Repacked, regenerated and commit-based ZIPs can have different hashes.")

    with ZipFile(io.BytesIO(data)) as archive:
        commit = archive.comment.decode("ascii")
        if commit not in RELEASES or RELEASES[commit][-1] != digest:
            raise ValueError("The ZIP comment does not match the measured commit.")
        repo, tag, html, icon, _ = RELEASES[commit]
        print(f"\n{repo} {tag}  {commit}")
        print(f"{'Original B':>11} {'In ZIP B':>10}  {'Use':<12}  Path")
        images = count = payload = 0
        for item in archive.infolist():
            payload += item.compress_size
            name = item.filename.partition("/")[2]
            if not name.lower().endswith((".png", ".webp", ".svg")):
                continue
            role = "first open" if name == icon else "example" if name.startswith("examples/") else "docs"
            print(f"{item.file_size:11d} {item.compress_size:10d}  {role:<12}  {name}")
            if name != icon:
                images += item.compress_size
                count += 1
    print(f"Docs and examples ({count} images)  {images} / {len(data)} B = {images / len(data):.1%}")
    print(f"Other entries  {payload - images} B    ZIP overhead  {len(data) - payload} B")
    print(f"ZIP / release HTML  {len(data)} / {html} B = {len(data) / html:.1f}x")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("archives", type=Path, nargs="+", metavar="ZIP")
    failed = False
    for index, path in enumerate(parser.parse_args().archives, 1):
        try:
            report(path)
        except (ValueError, BadZipFile, OSError) as exc:
            message = exc.strerror if isinstance(exc, OSError) else str(exc)
            print(f"Input {index} failed. {message}", file=sys.stderr)
            failed = True
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
