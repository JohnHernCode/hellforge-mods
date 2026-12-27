"""Render the public mod history from GitHub release notes, including in-place edits."""
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen

REPO = "JohnHernCode/hellforge-mods"
MODS = {
    "editor": "F8 Extender", "fighter": "Automaton Fighter",
    "hound": "Cyborg Hound", "helmet": "Helmet Trauma",
    "boundary": "No Traitor Bombardment", "breaches": "Terminid Breaches Off",
    "armor": "Clean Armor", "social": "Community Social", "content": "Cut Content Adder",
}
# The first individual releases were migrated together from one catalog.
BASE = {
    "editor": "Added Stoker underbarrel fuel controls and fixed magazine edits for the Stoker and Gallant.",
    "fighter": "Introduced strafing runs and difficulty-based fighter pairs on solo Automaton missions.",
    "hound": "Added charging Cyborg Hound packs with configurable patrol weight and pack size.",
    "helmet": "Fixed the maximum head health display and added helmet durability and HUD position settings.",
    "boundary": "Disabled the traitor countdown and punishment barrage outside the mission area.",
    "breaches": "Disabled new Terminid breaches while keeping nests and patrols active.",
    "armor": "Disabled the shared dirt and splatter effects on armor.",
    "social": "Added public lobby browsing and squad joining through the Social menu.",
    "content": "Adapted Triways’ Cut Content Adder for HellForge with LAS-22 Shear customization.",
}

def releases():
    headers = {"Accept": "application/vnd.github+json"}
    if os.getenv("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    page = 1
    while True:
        url = f"https://api.github.com/repos/{REPO}/releases?per_page=100&page={page}"
        with urlopen(Request(url, headers=headers), timeout=30) as response:
            batch = json.load(response)
        yield from batch
        if len(batch) < 100:
            return
        page += 1

def render():
    groups = {key: [] for key in MODS}
    for r in releases():
        key, sep, version = r["tag_name"].partition("-v")
        if key not in groups or not sep or not version or r["draft"] or r["prerelease"]:
            continue
        notes = (r["body"] or "").replace("\r", "").strip()
        if notes.startswith("Original catalog release, unchanged."):
            notes = BASE[key]
        groups[key].append((r["published_at"], version, r["html_url"], notes))
    if not all(groups.values()):
        raise ValueError("Incomplete release list. Retaining existing histories.")
    folder = Path("changelogs")
    folder.mkdir(exist_ok=True)
    for key, rows in groups.items():
        lines = [f"# {MODS[key]} changelog", f"[Mod page and installation](https://mods.writecode.ninja/{key}.html)"]
        for date, version, url, notes in sorted(rows, reverse=True):
            lines.append(f"## [{version}]({url}) · {date[:10]}")
            if notes:
                lines.append(notes)
        (folder / f"{key}.md").write_text("\n\n".join(lines)+"\n", encoding="utf-8", newline="\n")

if __name__ == "__main__":
    render()
