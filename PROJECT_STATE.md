# Colony project memory

## In-progress Lab experiment · earlier plot reservation (21 Dec 2026)

Candidate [5bb359f](https://github.com/Kirid420/Colony/commit/5bb359f16f72127bb6f473aab431706c13346bcf) on [experiment/lab-plots-v2](https://github.com/Kirid420/Colony/tree/experiment/lab-plots-v2) reserves up to one initial parcel per kind beginning day 3 after shelter planning, then lists reserved parcels only at the former housing/food/cash gate. Existing rent, construction, eligibility and 60-day employee contract rules are preserved. Organic lot search follows the existing road network and may connect a south-facing lot via a short side lane; formal layouts preserve row and soil rules. The manager retains one eligible prospective tenant through contract expiry and excludes them from automatic hiring and caravan selection. Daily exports record reservation/listing dates, site-rejection counts, free vs contracted candidates, intentions, and construction waits.

[Embedded Lab run](https://github.com/Kirid420/Colony/actions/runs/50810123054): three paired organic seeds with zoning on/off for two years and the other four layouts for one year. Syntax and runner compilation passed, but simulation outcomes pending. Keep game and play-dev source unchanged until results establish whether the candidate is a net improvement. No separate simulation engine is used.

## Lab experiment · town-integrated private plots (21 Dec 2026)

Candidate [9fe0a3b](https://github.com/Kirid420/Colony/commit/9fe0a3bedbd820f7a25b40d4ce77e09cb5243c9c) on [experiment/lab-plots](https://github.com/Kirid420/Colony/tree/experiment/lab-plots) lists ordinary private 5×5 lots through existing Organic, Plaza, Main street, Blocks and Spread rows generation. South-facing compatible entrances, reserved frontages, normal rent/build costs, no spawned tenants or firms. Adaptive private zoning has its own checkbox; manager lists after day 8 with housing, food and operating reserve checks, and allows eligible workers to lapse naturally subject to staffing limits.

[All seven actual embedded Lab runs and exported JSON](https://github.com/Kirid420/Colony/actions/runs/50792739019) succeeded technically: normal threats, adaptive policy, 61 consecutive daily samples per run, no page errors. [Daily selected evidence](docs/lab-private-plots-9fe0a3b.csv). Final day 61:

| Layout | Seed | First listing day | Plots | Leased | Stage 2+ | Completed contracts | Population | Food-days | Unhoused |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| organic | 13337 | — | 0 | 0 | 0 | 0 | 19 | 6.58 | 0 |
| blocks | 4242 | 15 | 3 | 1 | 1 | 2 | 21 | 4.73 | 0 |
| street | 4242 | 12 | 1 | 0 | 0 | 0 | 27 | 4.39 | 0 |
| plaza | 4242 | 23 | 2 | 0 | 0 | 0 | 28 | 4.48 | 0 |
| organic | 8127 | 14 | 3 | 1 | 1 | 2 | 25 | 10.07 | 1 |
| organic | 4242 | 8 | 1 | 0 | 0 | 0 | 28 | 1.78 | 0 |
| grid | 4242 | 17 | 2 | 0 | 0 | 0 | 29 | 8.46 | 0 |

All five layouts produced listed lots on seed 4242; one Organic seed produced none. Across the independent runs, 12 lots listed, two privately developed residential houses reached stage 2 with open entrances, and four construction contracts completed. No retailer or manufacturer opened. The workflow checks dimensions and selected layout tags, not every geometric relationship or continued path accessibility; those still need controlled verification. Organic 4242 food fell from baseline 6.88 to 1.78; causation not established. All seven runs encountered periods with no compatible accessible lot. Contract holds appeared late in Organic 4242 (day 58); in Organic 8127 there were no eligible business candidates at year-end.

**Next:** keep candidate isolated, reserve compatible private sites earlier within the existing town plans (not leftover sites), audit rejection causes and door/road connections; compare against zoning-off matching seeds, review contract-end/enterprise eligibility, and repeat actual Lab beyond first renewals. Do not promote to develop or play-dev until food stability and private enterprise are verified. The develop source and existing player downloads are unchanged.

## Latest Lab evidence · first year on 67869ab (21 Dec 2026)

Ran the actual embedded Lab's **Fast run 1 year** and **Export JSON** with adaptive development and wage negotiations on, standard climates and normal threats, on the original game source at 67869ab. [Actions run and complete Lab JSON artifacts](https://github.com/Kirid420/Colony/actions/runs/50775759344); [selected daily observations](docs/lab-annual-67869ab.csv). Every seed returned 61 consecutive records (day 1 through day 61) without page errors. The browser runners are only an execution environment for the existing Lab.

| Seed | Day 61 active population | Food-days | Unhoused | Treasury | Retailers / manufacturers |
| --- | ---: | ---: | ---: | ---: | --- |
| 4242 | 22 | 6.88 | 1 | 26,745c | 0 / 0 |
| 8127 | 22 | 5.38 | 0 | 7,760c | 0 / 0 |
| 13337 | 19 | 6.58 | 0 | 20,199c | 0 / 0 |

All starts had 10 active citizens and 400c. No winter daily sample had critical hunger; zero fuel-short days reported; all ended with zero away citizens and one child. These are daily samples, not proof that nobody ever went hungry, or that no deaths occurred. One observation per seed is not proof of reliability in other climates or over multiple years. The prepared normal-play comparison also completed, but is not the Lab baseline. No gameplay changes were made.

**Next experiment — private economic progression.** All 183 Lab daily records show zero retailers and manufacturers despite growth and cash accumulation. Source inspection shows `mkEco` starts with an empty plot list; `labFound` starts with no buildings or plots; the only call to `addPlot` is player placement. The adaptive manager `labDevelop` builds shared infrastructure, stores and farms but does not zone private plots. Consequently the current unmanaged zoning coverage cannot establish that the private enterprise mechanics are broken. Preserve the baseline. In a disposable Lab run, enable ordinary commercial and industrial plot placement after the housing/food threshold has been met, using paid existing construction and normal rent/eligibility. Track plot placement, eligible tenants, leases, resources, funding, construction completion, entrance access and stage-2 openings; separate covered business functionality from manager policy. Compare multiple seeds, then consider a bounded opt-in Lab zoning manager if useful. Continue cold and desert endurance testing separately.

## Current development build · Claude 28b and architectural roofs

See [import review](docs/CLAUDE-28B.md). Normal fresh and prior saves reached day 2. The home inspector applies a cosmetic style across the connected building. Connected remains default. Flat requires a rectangular roof at least 2 × 2 and Mansard and Monitor require 6 × 5. Tested all four via change events, six income tiers and monitor persistence with tools/roof-styles.cjs. Next verify actual food delivery under blocked storage and winter demand.

## Previous development build · Crew and shadows

The original toolbar remains the starting point. Crew groups Work, Schedule, Contracts and People. Keep text labels on navigation. Use job icons and contextual help inside dense grids. The chosen control style is folded paper. [Contracts](docs/graphics/character-style/contracts.jpg) and [People](docs/graphics/character-style/people.jpg) show the current interface.

Contracts previously expected an independent Repair rate. Repair credits Build and has no separate entry in the default rate table. Rendering configured rates fixes the exception without changing wages. Contract details are available under each name. Work priority headers now receive their click events. Scroll positions within active grids survive priority changes.

**Evidence.** Normal-play Chromium checks exercised crew navigation, job tooltips, negotiation and narrow panels. A controlled canvas test sampled shadow opacity before, inside and beyond a wall, door, window, rock, map edge, length limit and interior boundary. It also checked the no-sun, underground and indoor cases. Reproduce with `CHROMIUM=/usr/bin/chromium node tools/crew-review.cjs` with Playwright installed. Set `CAPTURE=1` to regenerate the two images.

**Next review.** Check late-day diagonal shadows at stepped wall corners and overlapping canopy silhouettes, then assess long rosters and pending renewals on a real touch device. The tests do not measure full-colony frame rate.


## Previous development build · Character art and interface

The active source combines the uploaded [handoff](HANDOFF.md) based on 4937d7c with the subsequent wildlife, facade, terrain and order changes. Keep the uploaded landing page, toolbar, menus and character art as the baseline. The alternative navigation in 81017b3 was withdrawn. [Style guide, visual evidence and remaining art work](docs/graphics/character-style/README.md).

**Normal play checks in Chromium.** A fresh save made in the uploaded file loaded through Continue with Mirqu Wood, five people and 128 × 96 tiles preserved. This checks initial loading only. A staged drag over a tree, bush and fern produced chop, cut and cut. All three roof settings rendered. The atlas produced 84 frames and all 78 tested building entries produced thumbnails. At 1366 × 768, 390 × 844, 740 × 360 and 320 × 568 the toolbar fit the viewport and the last Build category was reachable. No simulation or balance conclusions were drawn.

**Fresh usability findings.** The last category could be lost above short windows. The 320 px toolbar exceeded its container by 10 px. The menu now allows scrolling and the narrow toolbar fits. Text entry no longer moves the camera or toggles tools, and holding Space no longer rapidly alternates pause. The existing More menu now names the save location. Check dense stockpile filters and long workshop queues on touch next. Compare furniture angles and walking directions against the reference sheet before changing more sprites.

## Previous development notes
**Terrain and harvesting** — [Matched screenshots, stump checks and performance](docs/graphics/terrain/README.md). Next profile cold panning on mobile and review the lower HUD.

**Roof overlaps** — [Updated hall and barracks](docs/graphics/README.md#overlapping-roof-sections) show larger sections above extensions and south-only openings. Next profile roof view on a dense settlement.

**Stepped hall** — [Stress test and screenshots](docs/graphics/README.md#stepped-hall-stress-test) cover 237 indoor tiles, breaches and the enclosed courtyard rule. Next review narrow roof strips.

**Roof alignment** — [Touch comparison](docs/graphics/README.md#roof-alignment-corrections) records the corrected corner posts, windows and eaves. Check irregular shared roofs next.

**Graphics pass 2** — [Roofs and windows](docs/graphics/README.md#roofs-and-windows) are on develop. Next compare workshop, storage and barracks silhouettes without labels.


**Working graphics pass** — [Matched gameplay captures and next checks](docs/graphics/README.md) cover terrain, farms, storage, timber and portrait clearance. The stable milestone is unchanged.

**Current milestone — v1.50.1.** Game revision 84d114b closes the day-eight housing discrepancy on seed 4242 and tests physical relocation. The original [v1.50 recovery point](https://github.com/Kirid420/Colony/tree/v1.50) remains intact.
**Working development** — Follow [develop project memory](https://github.com/Kirid420/Colony/blob/develop/PROJECT_STATE.md) for the climate and barracks experiments. The milestone downloads remain at v1.50.1.


**Evidence** — [Lab results](LAB.md) cover the seven-day suite, controlled hauling and two year-long scenarios. Track unresolved items in [the feedback register](FEEDBACK.md).

**Development investigation** — [Climate testing](CLIMATE.md) is available in the working dev download. The long-term goal is viable settlement through informed choices across multiple climates, while retaining randomness and the possibility of failure. Measure risk, preparation, trade-offs and recovery across seeds.
**Adaptive housing** — The Lab fills shared rooms and can extend a company barracks. [Six climate runs](CLIMATE.md#first-week-with-adaptive-barracks) produced no extensions. The [access replay](CLIMATE.md#mountain-access-replay) found an unreachable site on 13337. Checking the doorstep reduced the day-eight housing gap from four to two. The [frontage experiment](CLIMATE.md#allowing-space-for-a-wing) advanced extension orders with mixed economic and housing results. The [project comparison](CLIMATE.md#housing-project-comparison) improved completion on desert 2 and delayed it on desert 9. The [desert 9 trace](CLIMATE.md#desert-9-zoning-trial) identified three vegetable plots. Allowing the wing did not accelerate housing. The [doorstep trial](CLIMATE.md#doorstep-only-comparison) changed one of six starts and improved neither housing nor outdoor sleep. Keep current farm ranking. The [early sleep trace](LAB.md#early-outdoor-sleep-on-standard-8127) found repeated demand for the same indoor tile. The [emergency shelter trial](CLIMATE.md#emergency-rest-trials) reduced outdoor sleep but left seven additional mountain survivors unhoused at day 8. Keep in development.


**Next experiment** — Compare mountain construction timing, worker availability and bed placement with the floor toggle on and off. The [care trace](CLIMATE.md#post-raid-care) confirmed both survivors were down during the earlier starvation collapse. The [emergency staffing experiment](CLIMATE.md#emergency-staffing) improved controlled feeding times but made no additional assignments in two ordinary replays. Keep it opt-in and investigate worker exclusions around the first recovery.

**Historical question** — Trace why the two citizens who froze on day 46 were sleeping outdoors. Record their bed assignment, occupancy, reservations, route, job transitions and injury state when sleep started. Check if reachable safe shelter existed. Compare the impact of seeking an available indoor floor with the original behavior, including travel, fatigue, private access and food costs. Avoid guaranteed survival, free heating or fewer threats.

**Recovered long-term goal** — The [graphical overhaul](GAME_DESIGN.md) remains a parallel design track. Capture real gameplay, compare terrain, buildings, connections, lighting and animation, and verify older saves before declaring it complete.

## Where decisions live

| Question | Record |
| --- | --- |
| What did earlier passes actually accomplish? | [History and evidence](CHANGELOG.md) |
| What should the simulation preserve? | [Design and systems](GAME_DESIGN.md) |
| Which problems need reproduction? | [Open investigations](KNOWN_ISSUES.md) |
| How do we compare builds? | [Lab protocol and baseline](LAB.md) |
| Which work comes next? | [Roadmap](ROADMAP.md) |
| How do I launch or recover the game? | [Run and recovery instructions](README.md) |
| How should a new coding session start? | [Contributor instructions](AGENTS.md) |

## Development cycle

1. Check the current branch, local changes, remote history and last tested revision. Preserve unfinished edits. Use a focused branch for experiments.
2. **Measure.** Reproduce one problem in the original game. Record the build, seed, policy, starting conditions and expected result.
3. **Analyze.** Identify the first divergence. Separate shortages, worker availability, transport delays and reporting gaps.
4. **Implement.** Change one cause at a time. Keep the standalone game, embedded Lab, graphics and mobile controls working.
5. **Validate.** Repeat the scenario and standard Lab suite. Compare like settings. Include failures, timeouts and skipped tests in the report.
6. **Publish and hand off.** Review the diff, merge tested work, push and verify the remote commit. Give a promoted release a new tag. Keep existing recovery tags intact.

## How to leave a usable checkpoint

Update this page's next experiment whenever priorities change. Append a short entry to the changelog covering the decision and reasoning, changed files, tested revision, measured outcomes, regressions, open questions and next action. Link larger results from LAB.md. For interrupted work, include the branch, last completed seed and command to resume. Preserve work on a branch before switching sessions.

Keep personal saves, raw chats and private links outside the public repository. Summarize project decisions with their source and confidence. When a new conversation contradicts earlier notes, record what changed and why.

**Fresh conversation prompt**

> Continue Kirid420/Colony. Read AGENTS.md and PROJECT_STATE.md, check the branch against GitHub, then resume the next experiment. Preserve the v1.50 recovery point and report measured results.

## Download channels
Continue game changes on develop, initially based on the f298704 stability candidate. See [publishing instructions](DOWNLOADS.md). The working dev download follows development publishes. Play Colony and Play Colony (with Lab) move together at tested milestones. The initial preview is available for testing while housing remains under investigation.

## Tree and stone graphics review
Reviewed 56 distinct cached renders from 12 families across four seasons and 20 seeds per family. See [tree sheet](docs/graphics/trees.jpg). Adjusted lighting, scale variation and snow handling. Chamfered rock terrain and replaced elliptical fallback stones with facets.
Captured the standard house in a staged clearing at fixed camera and time with construction completed for inspection, [open](docs/graphics/house-open.jpg) and [roofed](docs/graphics/house-roof.jpg). Next check roof joins over interior doors and grass showing inside the default plan.

## Continuous house roof
Roof view now merges enclosed spaces across partitions and covers rear and side walls. Verified one ridge and only the front facade visible on the 9×7 house. The open capture remained byte-identical. Next check stepped plans and courtyards.

## Roof stress test and fossil discovery
Run node tools/roof-stress.cjs and node tools/fossil-check.cjs from the repo root with Playwright and system Chromium. Both use disposable browser pages.
[Open](docs/graphics/stress-open.jpg) and [roofed](docs/graphics/stress-roof.jpg) test building has 386 interior tiles, 20 pitches, zero missing interior tiles and zero covered outdoor grass tiles with trees. [Clearing the courtyard](docs/graphics/stress-bare.jpg) makes it an enclosed room. Next investigate explicit open-sky designation and material continuity across stepped roofs.
Ordinary stone now adds a seeded fossil on mining at 0.4% surface and 4% underground. Controlled uniform stone yielded 41 and 465 respectively in 12,288 tiles each. Tested ore exclusion, hidden legacy deposits, both mining drops and sprite loading. Existing fossil deposits remain guaranteed and hidden.

## Roof comparison
Run node tools/roof-options.cjs for the six slate previews. Ground footprint checked against roofProfile. Raised wings are visual mockups only. Current playable levels remain surface and underground. Await design selection before changing the renderer.

Hybrid comparison added to tools/roof-options.cjs. Four hand-selected wings get independent hips and the courtyard core stays connected. Upper floor remains a mockup. No gameplay change.

## Connected roofs and finishes
Option 3 now draws one cached distance field per connected roof. Slate default. Run node tools/roof-stress.cjs to compare slate, cedar, clay, thatch, copper and scalloped tiles. Finishes are renderer previews pending selection. Tested standard house and 386 interior tiles in one connected roof, no misses or covered grass with trees, zoom 9/14/24/48. Bare courtyard still classified as a room. Next review finishes and large-map performance.

## Income-based roof finishes
At dawn, sum smoothed adult earnings by home. Upgrade at 6, 12, 18, 26 and 36 coins/day from thatch through cedar, clay, slate, scallop and copper. No material or cash cost yet. Connected homes share the highest tier. Unassigned roofs default to slate. See ROADMAP.md for construction and upper floors. Run node tools/roof-styles.cjs for tier checks and same-house concept renders. Only connected style ships for now.

## First-winter normal gameplay checks

Run node tools/winter-check.cjs with Playwright and Chromium. The interrupted two-meal batch previously lost three vegetables and two meat. After the fix, cancelling twice following reload returned all 9 vegetables and 8 meat, and the next batch produced two meals. Buying and eating raised food from 10 to 65. Tested old single-pair cancellation, full and filtered storage rerouting, mid-haul reload, a parka, normal 12-unit fueling and emergency one-wood and one-coal deliveries. The last wood failed before the emergency fix.

Run node tools/winter-season.cjs for an autonomous stocked shelter starting day 46 with five founders, retail and welfare enabled. No Lab. [Daily observations](docs/winter-stocked.csv) are from one run after the cooking fix, before small-load changes. Counts for cooking, collection and fuel are cumulative. All founders survived to day 61. All wore parkas by day 49. No daily sample below 20 food. Prepared stock hit zero day 60 after cooking stopped at 61 batches. This tests access given supplies, not starting from spring. The initial health probe used an unavailable field and was excluded. The harness now records health, raw food, batch availability and reserves. Next investigate the late-winter stock gap across several starts and verify spring-to-winter production.

## Spring-to-winter food pass

See [first-year food checks](docs/food-year.md). The pre-patch prepared colony reached spring with five founders but had zero stored meals from day 58. Fixed indoor specialist storage, capacity and filter checks, winter pantry estimates, spoilage counts and the ship reserve. Added remaining winter days and kitchen guidance to status. Pantry and winter job checks passed. Four normal-step spring days on a smaller farm passed. Next compare actual shipments and clothing replacement over a full patched year.

## Game menu, equipment and seasonal follow-up

The [game menu and equipment guide](docs/save-and-equipment.md) covers browser slots, portable save files, condition and crafting grades. Run node tools/save-gear-check.cjs for desktop and mobile menu controls, rejected invalid JSON, browser slots, portable files, legacy defaults and equipment through hauling. Pantry and winter job checks cover replanning a stale automatic shipment and replacing expiring clothing with a stocked spare.

The [normal-step year](docs/food-year-normal.csv) finished. Food shipments stopped after day 47, yet prepared meals reached zero by the following spring. One of five founders remained active at the end of this prepared 72-tile trial. The prior snapshot did not distinguish death from absence. Future runs record both. Repeat with a sustained winter reserve and replacement clothing before changing baseline crop yields.
