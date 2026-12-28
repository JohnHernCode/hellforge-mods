# F8 Extender changelog

[Mod page and installation](https://mods.writecode.ninja/editor.html)

## [0.26.0-sdk20-hf050](https://github.com/JohnHernCode/hellforge-mods/releases/tag/editor-v0.26.0-sdk20-hf050) · 2026-12-28

### Personal Shield (solo)

Open F8 > Player > Armor, select your equipped armor and expand Personal Shield (Solo). Turn it on and apply before deploying. The cyan meter shows your remaining shield. Set health, recharge delay and points per second separately for each armor. Defaults are 150 HP, 5 seconds and 25 HP/s. No Dune backport required. Existing passives stay in place. Status effects and knockback can still get through.

### Fixes

- Missing Scope of Authority and Dune armor edits stay saved until the kit is available again.
- Modded stratagem cooldowns restore by name. Old slot numbers are preserved and skipped so changed load orders cannot apply them to another call-in.

### Install

Close HellForge and back up your mods. Update editor-expansion and allied-reinforcements together in the mods folder. Keep cut-content inside editor-expansion. Keep your profile and saved settings.

https://mods.writecode.ninja/editor.html

## [0.25.0-sdk20-hf050](https://github.com/JohnHernCode/hellforge-mods/releases/tag/editor-v0.25.0-sdk20-hf050) · 2026-12-27

Header fix: Playstyles and Loadouts now stack clear of the pending count. Allied settings point to the solo toggle.
Update both editor-expansion and allied-reinforcements together. Keep editor-expansion/cut-content in place.
F8 > Always Bring > Loadout setup > All allied call-ins (solo) > ON > Apply before deploying.
Off by default. Independent of normal Always Bring. Adds up to six allied call-ins after existing selections and mission grants, skipping duplicates and stopping at 16 total.
Thanks to Piky#2400 for suggesting component #90 from a Super Earth unit to give allies their faction while retaining their own AI and weapons.
All 15 variants registered. Only the Hulk has been tested in a mission with the new faction method so far.
F8 Tuning Expansion is now F8 Extender. Existing settings and the editor-expansion folder name stay the same.

Close HellForge and replace the editor-expansion folder, including cut-content. Update Allied Reinforcements too. Install the optional warbonds separately and match versions across your squad.

- Helldrivers 0.4.71 adds F8 controls for the BE-3 Hive, Shear, FRV call-ins and armor. Hive seeker controls target its own missile entity and refuse shared W.A.S.P. edits.
- Dune 5.9.56 adds Lasgun, Crysknife, Shield Piercer, Stone Burner and armor controls. Dune requires current Steam game files and a synced account that owns the warbond. Extra stats or passives replace Personal Shield until reset.

Hive flight changes and Dune gameplay still need mission testing. Please send your HellForge log ZIP and mod list with any issues.

https://mods.writecode.ninja/editor.html

## [0.24.2-sdk20-hf050](https://github.com/JohnHernCode/hellforge-mods/releases/tag/editor-v0.24.2-sdk20-hf050) · 2026-12-26

Added Stoker underbarrel fuel controls and fixed magazine edits for the Stoker and Gallant.
