#!/usr/bin/env python3
"""Validate Private AI documentation invariants."""

from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


def main():
    try:
        errors = []
        for path in (ROOT / "phala-cloud/confidential-ai").rglob("*.mdx"):
            for number, line in enumerate(path.read_text().splitlines(), 1):
                if re.match(r"^api\s*:", line):
                    value = line.split(":", 1)[1].strip().strip("\"'")
                    parts = value.split()
                    try:
                        url = urlsplit(parts[1]) if len(parts) == 2 else None
                    except ValueError:
                        url = None
                    if url is None or url.scheme not in {"http", "https"} or not url.netloc:
                        errors.append(f"{path.relative_to(ROOT)}:{number}: api metadata must use an absolute URL")
        files = subprocess.run(
            ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
            cwd=ROOT, check=True, capture_output=True,
        ).stdout.split(b"\0")
        prohibited = (b"mr" + b"-kms", b"mr" + b"_kms")
        for name in files:
            if not name:
                continue
            path = ROOT / name.decode("utf-8", errors="surrogateescape")
            if path.is_file() and any(term in path.read_bytes().lower() for term in prohibited):
                errors.append(f"{path.relative_to(ROOT)}: prohibited KMS measurement name")
    except (OSError, UnicodeError, subprocess.CalledProcessError) as error:
        print(f"Private AI validation could not complete: {error}", file=sys.stderr)
        return 1
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("Private AI checks passed: absolute API URLs and measurement names")
    return 0


if __name__ == "__main__":
    sys.exit(main())
