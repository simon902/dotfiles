#!/usr/bin/env python3
# Install the Zotero plugins into the "default" profile (see .zotero/zotero/profiles.ini).
# Each plugin is downloaded from its own update feed, picking the newest version that
# supports the installed Zotero. Already-installed plugins are skipped: Zotero updates them.

import json
import re
import shutil
import sys
import urllib.request
from pathlib import Path

PLUGINS = {
    "better-bibtex@iris-advies.com":
        "https://github.com/retorquere/zotero-better-bibtex/releases/download/release/updates.json",
    "zotmoov@wileyy.com":
        "https://raw.githubusercontent.com/wileyyugioh/zotmoov/master/updates.json",
    "zotero-format-metadata@northword.cn":  # Linter for Zotero
        "https://github.com/northword/zotero-format-metadata/releases/download/releaser/update.json",
}

zotero = shutil.which("zotero")
if not zotero:
    print("zotero: not installed, skipping plugins")
    sys.exit(0)

extensions_dir = Path.home() / ".zotero" / "zotero" / "default" / "extensions"


def parse_version(version):
    # "10.0.7.SOURCE.abc" -> (10, 0, 7); "11.*" -> (11, inf)
    parts = []
    for part in version.split("."):
        if part == "*":
            parts.append(float("inf"))
        elif part.isdigit():
            parts.append(int(part))
        else:
            break
    return tuple(parts)


def zotero_version():
    app_dir = Path(zotero).resolve().parent
    for ini in (app_dir / "app" / "application.ini", app_dir / "application.ini"):
        if ini.exists():
            match = re.search(r"^Version=(.+)$", ini.read_text(), re.M)
            if match:
                return parse_version(match.group(1))
    return None


def is_compatible(update, version):
    if version is None:
        return True
    target = update.get("applications", {}).get("zotero", {})
    low = parse_version(target.get("strict_min_version", "0"))
    high = parse_version(target.get("strict_max_version", "*"))
    # Pad so that 10.0.7 compares correctly against e.g. "10.*" or "10.999"
    pad = lambda v, fill: v + (fill,) * (4 - len(v))
    return pad(low, 0) <= pad(version, 0) <= pad(high, 0)


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "dotfiles-installer"})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


version = zotero_version()
extensions_dir.mkdir(parents=True, exist_ok=True)

for plugin_id, feed_url in PLUGINS.items():
    target = extensions_dir / f"{plugin_id}.xpi"
    if target.exists():
        print(f"zotero: {plugin_id} already installed")
        continue

    try:
        updates = json.loads(fetch(feed_url))["addons"][plugin_id]["updates"]
        compatible = [u for u in updates if is_compatible(u, version)]
        if not compatible:
            print(f"zotero: no version of {plugin_id} supports this Zotero")
            continue
        newest = max(compatible, key=lambda u: parse_version(u["version"]))
        data = fetch(newest["update_link"])
    except Exception as error:
        print(f"zotero: could not download {plugin_id}: {error}")
        continue

    partial = target.with_suffix(".part")
    partial.write_bytes(data)
    partial.rename(target)
    print(f"zotero: installed {plugin_id} {newest['version']}")
