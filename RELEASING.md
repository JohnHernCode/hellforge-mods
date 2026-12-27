# Publishing a mod update

Each public mod gets its own GitHub release. Keep the old catalog and previous releases available for existing links. Editing an existing ZIP or tag does not trigger a new alert.

1. Check the public ZIP against the mod manifest. Use the complete version, including any suffix. Keep private builds out of the release.
2. Draft a GitHub release from main with a new tag from the table below. Replace VERSION with the exact version, for example `armor-v0.1.1`. Attach the single public ZIP before publishing.
3. Put the important changes and any installation or save migration steps first. The email includes the first 1,200 characters of the release notes, a ZIP link, and the full release link. Use a draft or prerelease for testing.
4. Publish the final release. WriteCode checks every 15 minutes. Only confirmed subscribers following the mod or all mods receive the update. Several releases in one check can share an email.
5. Update the download URL, size and version on the mod page and library, plus README.md and SHA256SUMS.txt. Check the live links before posting your Discord blurb.

| Mod | Tag | Page |
| --- | --- | --- |
| F8 Extender | `editor-vVERSION` | https://mods.writecode.ninja/editor.html |
| Automaton Fighter | `fighter-vVERSION` | https://mods.writecode.ninja/fighter.html |
| Cyborg Hound | `hound-vVERSION` | https://mods.writecode.ninja/hound.html |
| Helmet Trauma | `helmet-vVERSION` | https://mods.writecode.ninja/helmet.html |
| No Traitor Bombardment | `boundary-vVERSION` | https://mods.writecode.ninja/boundary.html |
| Terminid Breaches Off | `breaches-vVERSION` | https://mods.writecode.ninja/breaches.html |
| Clean Armor | `armor-vVERSION` | https://mods.writecode.ninja/armor.html |
| Community Social | `social-vVERSION` | https://mods.writecode.ninja/social.html |
| Cut Content Adder | `content-vVERSION` | https://mods.writecode.ninja/content.html |

For a new mod, use a distinct lowercase slug and add its checkbox and name to the website and WriteCode workflows. All-mod subscribers automatically match new slugs.

## Discord blurb

```md
## [Mod name] updated to [exact version]

**Added**
- [What players can now do]

**Fixed**
- [What changed]

**Install**
[Update instructions specific to this build]

Download and instructions — <https://mods.writecode.ninja/SLUG.html>
All mods — <https://mods.writecode.ninja/>
Get email updates — <https://mods.writecode.ninja/updates.html?mod=SLUG>
```

Replace SLUG with the page name from the table and omit empty sections.

## Changelogs

The mod pages describe gameplay. Put version-specific information in GitHub release notes. The Refresh mod changelogs workflow builds changelogs/*.md when a release is published or edited. A daily refresh catches edits made through automation. To refresh immediately, run that workflow manually or run python .github/scripts/changelogs.py from the repo root and commit the Markdown files. Keep installation steps and compatibility notes current on the main mod pages.
