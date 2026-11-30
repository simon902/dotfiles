#!/bin/bash
# Render the Zotero user.js from its template, filling in this machine's home directory.

SCRIPT_DIR=$(dirname "$(readlink -f "$0")")
CONFIG_ROOT=${1:-$(readlink -f "$SCRIPT_DIR/../../..")}
TEMPLATE_PATH=${2:-$SCRIPT_DIR/templates}

TARGET="$CONFIG_ROOT/.zotero/zotero/default/user.js"
mkdir -p "$(dirname "$TARGET")"

# Escape characters that are special in a sed replacement
home=$(printf '%s' "$HOME" | sed 's/[&|\\]/\\&/g')
{
  echo "// GENERATED from install/dependencies/pre/templates/zotero-user.js - edit the template, not this file."
  echo
  sed "s|@HOME@|$home|g" "$TEMPLATE_PATH/zotero-user.js"
} > "$TARGET"
