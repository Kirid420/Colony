# Development history
## Working development — stone, shadows and stumps

Continuous stone texture replaces repeating natural rock centers. Softened contact shadows and refreshed them after harvesting. Newly cut stumps retain species and size variant through save and load. [Visual comparisons](docs/graphics/terrain/README.md)

## Working development — overlapping eaves

Larger pitches cover smaller wings. Extended north and side eaves and kept only south-facing exterior openings in roof view. [Comparison](docs/graphics/README.md#overlapping-roof-sections)

## Working development — irregular rooms

Centered ridges over continuous roof spans. Added a [repeatable stepped hall test](docs/graphics/README.md#stepped-hall-stress-test).

## Working development — roof alignment

Extended eaves, aligned window frames, moved labels clear of north windows and restored full-size south timber posts. [Touch comparison](docs/graphics/README.md#roof-alignment-corrections)

## Working development — roofs and windows

Cycle Roof → Map → Open to see tiled roofs, inspect enclosed tiles and return to interiors. Window panes change with daylight. These are visual changes only. [Comparison](docs/graphics/README.md#roofs-and-windows)


## Working development — terrain and timber

Blended surface terrain across cached map sections, added crop furrows, stockpile slats and timber joinery, and reserved space beside the objective. See the [visual comparison](docs/graphics/README.md).

## Working development — temporary staffing

Added an opt-in Lab dispatch policy for urgent care, staffing counters, a raid pause and [controlled comparisons](CLIMATE.md#emergency-staffing). Ordinary scheduling remains the default.

## Working development — post-raid care

Doctors prioritize bleeding and urgent hunger, try other reachable patients after a blocked route and separate feeding from treatment. The Lab warns when no adult is standing. [Annual and mountain results](CLIMATE.md#post-raid-care) remain development evidence.

## Working development — emergency rest

Citizens can reserve a barracks floor when beds are full and retry during damaging cold. Added a Lab comparison switch, sleep counters, death details and [paired evidence](CLIMATE.md#emergency-rest-trials). Stable downloads remain unchanged.

## Working development — comparing housing projects

The Lab weighs useful beds, materials, construction work and food reserves when a barracks can expand. The development audit and housing replay record the comparison.

## Working development — room for expansion

The adaptive manager considers future wing access, distance and soil fertility during site selection. The housing replay reports the starting lot on stderr and includes daily food reserves, funds and site preferences in its CSV.

## Working development — housing access

Check routes before ordering a shelter, resuming clearance or adding a wing. Record rejected lots and blocked expansion tiles in the Lab development audit. Added an isolated doorstep regression and a seven-day housing replay.

## Working development build

Added climate selection, exposure diagnostics and demand-based shared beds and barracks extensions. See [Lab evidence](LAB.md).

## Repository memory pass

Added the [primary guide](PROJECT_STATE.md), contributor instructions, design notes, roadmap, investigation list and [Lab results](LAB.md). Gameplay and the existing smoke runner are unchanged. The previous two-case smoke check used different seeds for each policy, so it cannot establish the effect of adaptive management.

## Verified recovery — v1.50

- 76732f5 preserved the supplied Logistics Optimization file unchanged. The SHA-256 is in [README.md](README.md).
- a084106 added recovery instructions and smoke.py. Chromium completed seven days with 4242 (adaptive off) and 1234 (adaptive on), including JSON export. GitHub main and the recovery tag were verified at publication.
- Local HTTP plus Chromium restored browser testing. The need for a separate Node runner is now conditional on performance or portability.

## Earlier history recovered from “Continue Colony Development”

These entries summarize a shared development discussion. Earlier binaries and raw reports were unavailable for direct comparison. Treat the following as historical claims, not results for the tagged file.

| Stage | Evidence and remaining question |
| --- | --- |
| Storage Controls and Logistics Reliability | Earlier notes reported successful 75-unit wood insertion, corporate accounting, save restoration and filter/priority persistence. Worker relocation remained unverified. A reported 41.5% spoilage reduction lacks a recoverable comparison dataset. |
| Recovery R01 | A simplified reconstruction was set aside when original source became available. Keep it out of the main lineage. The original Reliability candidate was unavailable at that recovery step. |
| Lab Recovery | Restored work from Storage Controls with configurable seeds and seven-day runs. An earlier 4242 report described 10/10 survivors, 2,573 delivered units matching pickups, four food-days remaining and zero physical relocations. The test may never have required relocation. |
| Logistics Safeguards and Storage Efficiency | Reported ownership checks, alternative destinations, persisted origins, higher-priority redistribution and fallback counters. Browser validation was blocked. Recheck behavior in the tagged build. |
| Optimization and headless testing | Search cost, workload distribution and failed retries remained concerns. A reported Node extraction timed out with zero of three runs complete. That runner is absent from this repository. |

Several candidates shared the v1.50 name. The available history cannot prove that every Reliability change survived recovery. Compare individual behaviors using [the regression scenarios](KNOWN_ISSUES.md) before declaring parity.

## Historical design review — v0.88 and the v0.89 proposal

“Continue Colony Sim Development” described marble, steel and glass walls, windows, material costs, research and fire resistance as v0.88 work. v1.50 defines mwall, steelwall, glasswall and window with costs and research. The glass structure is labeled Glass partition. Historical fire behavior and save compatibility need separate checks.

The next proposed milestone emphasized terrain, architecture, connected structures, lighting and animated citizens. [Visual review criteria](GAME_DESIGN.md) translate the proposal into tests. The available discussion reported no implementation during that exchange. Completion in intervening builds is unknown.

One additional historical conversation could not be retrieved. Keep its scope open until a readable source is available. Record recovered goals, later changes and supporting evidence separately.

## Stability candidate 7519b78

Updated index.html, expanded smoke.py and added regression.py. [Review findings](KNOWN_ISSUES.md) cover all 17 items and the corrected loss history. [Candidate results](LAB.md) identify a housing difference on seed 4242. Hold release promotion until it is understood. No price, research cost or raid scaling changes.

## v1.50.1 — Stability and housing

Promotes the stability fixes after a midday shelter clearance check resolved the 4242 housing delay. The three adaptive runs ended with everyone housed. Browser regression checks and both controlled wood transfers passed. [Annual results](LAB.md) show winter losses and substantial treasury growth. Investigate winter exposure next. [Feedback](FEEDBACK.md) tracks remaining concerns.

## Development — climate diagnostics

df91a8a adds site selection, per-citizen exposure records and restart controls. No survival thresholds, baseline resources, manager decisions or market prices changed. The [first experiments](CLIMATE.md) point to outdoor sleep as the next investigation.
