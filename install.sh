#!/bin/bash
# Installs VOLTIQ into /Applications from the latest release.
# Usage: curl -fsSL https://cdavio.github.io/VOLTIQ/install.sh | bash
set -euo pipefail
BASE="https://github.com/CDAVIO/VOLTIQ/releases/latest/download"
[ "$(uname -s)" = "Darwin" ] || { echo "VOLTIQ is a Mac app." >&2; exit 1; }
TMP=$(mktemp -d)
MNT="$TMP/mount"
cleanup() { hdiutil detach "$MNT" -quiet 2>/dev/null || true; rm -rf "$TMP"; }
trap cleanup EXIT

echo "Downloading VOLTIQ…"
curl -fsSL "$BASE/VOLTIQ.dmg" -o "$TMP/VOLTIQ.dmg"
WANT=$(curl -fsSL "$BASE/VOLTIQ.dmg.sha256" | tr -d '[:space:]')
HAVE=$(shasum -a 256 "$TMP/VOLTIQ.dmg" | awk '{print $1}')
[ -n "$WANT" ] && [ "$WANT" = "$HAVE" ] || { echo "The download does not match its checksum. Nothing was installed." >&2; exit 1; }

mkdir -p "$MNT"
hdiutil attach "$TMP/VOLTIQ.dmg" -nobrowse -readonly -mountpoint "$MNT" -quiet
[ -d "$MNT/VOLTIQ.app" ] || { echo "The disk image does not contain VOLTIQ." >&2; exit 1; }
if pgrep -x VOLTIQ >/dev/null 2>&1; then echo "Quit VOLTIQ first, then run this line again." >&2; exit 1; fi
rm -rf "/Applications/VOLTIQ.app"
ditto "$MNT/VOLTIQ.app" "/Applications/VOLTIQ.app"
echo "VOLTIQ is in Applications. Opening it now."
open "/Applications/VOLTIQ.app"
