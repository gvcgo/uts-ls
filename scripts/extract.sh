#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEFAULT_VSIX="$ROOT/../dcloud-ide.hbuilderx-language-services-latest.vsix"
OPEN_VSX_API="https://open-vsx.org/api/dcloud-ide/hbuilderx-language-services/latest"

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

fetch() {
  local url="$1" out="$2"
  echo "downloading $url"
  if command -v curl >/dev/null 2>&1; then
    curl -fL --retry 3 --connect-timeout 15 -o "$out" "$url"
  elif command -v wget >/dev/null 2>&1; then
    wget -O "$out" "$url"
  else
    echo "error: curl or wget is required to download the vsix" >&2
    exit 1
  fi
}

latest_vsix_url() {
  local json
  if command -v curl >/dev/null 2>&1; then
    json="$(curl -fsSL --retry 3 --connect-timeout 15 "$OPEN_VSX_API")"
  elif command -v wget >/dev/null 2>&1; then
    json="$(wget -qO- "$OPEN_VSX_API")"
  else
    echo "error: curl or wget is required to resolve the latest vsix" >&2
    exit 1
  fi
  printf '%s' "$json" | sed -n 's/.*"download":"\([^"]*\)".*/\1/p' | head -n 1
}

# Usage: extract.sh [local.vsix | URL]. With no argument, prefer the vsix next
# to the repository, otherwise download the latest build from Open VSX.
SRC="${1:-}"
if [ -z "$SRC" ]; then
  if [ -f "$DEFAULT_VSIX" ]; then
    SRC="$DEFAULT_VSIX"
  else
    SRC="$(latest_vsix_url)"
    if [ -z "$SRC" ]; then
      echo "error: failed to resolve the latest vsix from $OPEN_VSX_API" >&2
      exit 1
    fi
  fi
fi

case "$SRC" in
  http://* | https://*)
    VSIX="$TMP_DIR/extension.vsix"
    fetch "$SRC" "$VSIX"
    ;;
  *)
    VSIX="$SRC"
    ;;
esac

if [ ! -f "$VSIX" ]; then
  echo "vsix not found: $VSIX" >&2
  echo "pass a local .vsix path or URL; with no argument the latest Open VSX build is downloaded" >&2
  exit 1
fi

# VS Marketplace serves the package gzip-encoded; Open VSX serves a plain zip.
if [ "$(od -An -tx1 -N2 "$VSIX" | tr -d ' \n')" = "1f8b" ]; then
  gunzip -c "$VSIX" > "$TMP_DIR/extension.zip"
  VSIX="$TMP_DIR/extension.zip"
fi

if [ "$(od -An -tx1 -N4 "$VSIX" | tr -d ' \n')" != "504b0304" ]; then
  echo "not a vsix/zip archive: $VSIX" >&2
  exit 1
fi

rm -rf "$ROOT/runtime"
mkdir -p "$ROOT/runtime"
unzip -o -q "$VSIX" 'extension/*' -d "$ROOT/runtime"

# Linux is case-sensitive; the package references the lowercase name.
INDEX_DIR="$ROOT/runtime/extension/htmlservice/out/index"
if [ -f "$INDEX_DIR/HTMLIndexProcessor.js" ]; then
  mv "$INDEX_DIR/HTMLIndexProcessor.js" "$INDEX_DIR/htmlIndexProcessor.js"
fi

# The DCloud plugin expects these paths to exist.
mkdir -p "$ROOT/.data/hx/HBuilder X/newIndexDb"
mkdir -p "$ROOT/.data/hx/HBuilder X/indexdb"

if [ ! -f "$ROOT/runtime/extension/jsonservice/out/server/server.js" ]; then
  echo "warning: extracted package has no jsonservice; bin/uts-ls-json requires the HBuilderV runtime" >&2
fi

echo "extracted to $ROOT/runtime/extension"
