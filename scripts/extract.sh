#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VSIX="${1:-$ROOT/../dcloud-ide.hbuilderx-language-services-latest.vsix}"

if [ ! -f "$VSIX" ]; then
  echo "vsix not found: $VSIX" >&2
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

echo "extracted to $ROOT/runtime/extension"
