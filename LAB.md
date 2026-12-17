# Colony Lab protocol and measured results

## Standard pass

Use the embedded game engine. Start a fresh browser page per seed using [the local server](README.md). Set the URL query to `?seed=4242`, then repeat for **8127** and **13337**. Open Lab, explicitly choose the adaptive development and wage policy, run seven days and export JSON. Three runs give 21 simulated days per policy. Run separately if time is limited. Save each result before moving on.

The v1.50 tag’s `python smoke.py` checks 4242 off and 1234 on. For the table below a temporary copy used the three standard seeds per policy and retained the downloads. It checked seed, eight consecutive records including the starting day, final day, cleared target and uncaught page errors. Verify actual elapsed days because labRecord also stops when no citizens remain.

## v1.50 baseline

Chromium, game revision a084106, fresh Adaptive Founding scenarios, no manual development. Each row reports the final daily sample on day 8. [Daily readings](baseline-v1.50.csv) preserve selected fields from all eight samples per run. Policy is recorded by the test harness. Food is measured in days of reserves.

| Seed | Adaptive | Population | Food days | Unhoused | Treasury | Picked | Delivered | In transit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 4242 | off | 10 | 0.079 | 10 | 783 | 0 | 0 | 0 |
| 8127 | off | 10 | 0 | 10 | 780 | 1 | 1 | 0 |
| 13337 | off | 10 | 0.55 | 10 | 1021 | 31 | 31 | 0 |
| 4242 | on | 10 | 10.166 | 0 | 2012 | 2707 | 2707 | 0 |
| 8127 | on | 10 | 5.783 | 0 | 1192 | 1695 | 1695 | 0 |
| 13337 | on | 10 | 10.193 | 0 | 1846 | 2465 | 2465 | 0 |

All six runs completed, totaling 42 simulated days. Without adaptive management or player orders all ten citizens remained unhoused and food reserves ended below one day. With adaptive management every colony ended with housing for all ten and at least 5.78 food-days. Keep policy fixed when comparing builds. These single observations per setting cannot establish repeatability, long-term survival or the effect of a specific logistics change.

Pickup and delivery totals matched at day 8. This leaves [container relocation and inventory conservation](KNOWN_ISSUES.md) open. The earlier 4242 report lacks a confirmed matching setup, so its 2,573 deliveries are historical context only.

## Longer checks and reports

Four 15-day seasons make one year. Use the one-year option for winter survival, five years for progression, ten for systemic stability and 25 for endurance. These remain unverified here. The earlier proposed 32/64-day checks require a separate duration control or test harness.

For each pass retain revision, seed, policy, scenario, requested and elapsed days, runtime, early stop reason, daily metrics and any missing data. Compare food, housing, population, treasury, citizen cash and hauling against the same settings. Record unexpected changes and the next experiment in [project memory](PROJECT_STATE.md).

## Stability candidate 7519b78

`python smoke.py` ran the real embedded Lab in headless Chromium. Adaptive management was enabled, threat suppression was off, and every run exported eight daily samples covering seven elapsed days. A sentinel in the normal autosave slot survived all runs.

| Seed | Day 8 population | Food days | Unhoused | Treasury | Storage units relocated |
| --- | --- | --- | --- | --- | --- |
| 4242 | 10 | 9.406 | 2 | 2288 | 0 |
| 8127 | 10 | 5.783 | 0 | 1192 | 0 |
| 13337 | 10 | 10.796 | 0 | 1812 | 0 |

Seed 4242 ended with two more unhoused citizens than the tagged adaptive run. Compare the day of each shelter order, clearance status, materials and finished beds before drawing conclusions. Zero relocation counts still require a controlled stimulus.

`python regression.py` passed landing, normal autosave and continue, custom Lab seed selection, button placement at 390 and 1280 pixels, threat toggle state, forced route failure, downed fight guards, recovery thresholds, floating text suppression, simulated step failure and resume, site clearance and a replacement wall order. A full winter and an actual threat-suppression comparison remain open.

## v1.50.1 investigation — game revision 84d114b

All three adaptive seven-day browser runs completed with JSON export and the normal autosave intact. The two other seeds matched the previous candidate on the reported end metrics.

| Seed | Population | Unhoused | Food days | Treasury |
| --- | --- | --- | --- | --- |
| 4242 | 10 | 0 | 9.560 | 2278 |
| 8127 | 10 | 0 | 5.783 | 1192 |
| 13337 | 10 | 0 | 10.796 | 1812 |

**Housing.** In the previous candidate, seed 4242 had four completed shelters and a site waiting on four obstacles on day 7. It ordered the fifth shelter on day 8 and housed everyone on day 9. Preferring a different ready site stalled at two beds in a trial, so that change was discarded. Rechecking the pending site at midday allowed the fifth shelter to finish by day 8. No additional purchases or resources were introduced. Failed bed placements no longer count as orders.

**Hauling.** Run `python relocation.py`. In an isolated scene the real path, movement and job functions transported 75 wood from a priority-one chest to a priority-five chest. Both runs followed the same inventory sequence below. A second worker could not claim the same stock. Interrupting the first trip after pickup freed its reservation and preserved the cargo. The worker completed both runs without stale claims or a reverse assignment.

| Source | Carried | Delivered |
| --- | --- | --- |
| 75 | 0 | 0 |
| 25 | 50 | 0 |
| 25 | 0 | 50 |
| 0 | 25 | 50 |
| 0 | 0 | 75 |

Both samples reported 75 relocated units. The ordinary week-long runs recorded zero. The controlled test proves the mechanism works under the stated conditions. It does not establish how often autonomous colonies need it.

**Annual method.** Run `python profile_lab.py 4242 60` and repeat with `--peaceful`. The headless browser calls the game's own 0.05-second steps with adaptive management, sampling each dawn. The first sample is day 2, the last day 61. Only the second run suppresses new raids and manhunter packs. The normal run preceded the addition of raid-size logging. Event selection can change later random draws, so one pair cannot isolate causation. Wall times include concurrent test load and exclude browser startup and report export.

| Seed 4242 | Population | Treasury | Food days | Simulated ticks | Step time |
| --- | --- | --- | --- | --- | --- |
| Standard threats | 6 | 14,670c | 6.64 | 719,520 | 154.7 s |
| Threats suppressed | 10 | 20,589c | 15.01 | 719,520 | 159.6 s |

The standard run recorded a raid death on day 44, two freezing deaths on day 46 and a fire death on day 52. No losses were recorded with threats suppressed. [Daily samples](annual-v1.50.1.csv) show that treasury growth persisted in both settings. No pricing or threat scaling changes were made. The timings establish a browser baseline. They do not compare Node performance.

## Climate experiments on develop

[Climate testing](CLIMATE.md) includes a three-seed desert and mountain comparison, a repeat of the standard annual run and instructions for changing the environment. Track both the outcomes and the decisions available to the player. An early colony loss is a simulation outcome. Missing samples, an exception or a mislabeled climate are test failures.

## Adaptive barracks

The working build measures `barracksBeds` and `barracksResidents` independently of total housing. The planner counts pending beds before requesting another room. It uses up to three two-tile beds in an ordinary 5×5 shelter. The final interior row remains open for circulation and covered storage.

When there is still a shortage, a completed company barracks with a clear lot beyond the entrance can gain a two-bed room. The old doorway stays in service. Ten new walls and a new door cost 34 wood instead of the 49 wood needed for a separate 5×5 shell. Each bed costs four planks in either case. If the site check fails, ordinary shelter selection continues. `annexesPlanned` counts plans, including those still under construction.

Run `python regression.py` to check a controlled site with a private-room rejection, an obstructed approach, preservation of the existing wall, unpaid orders, unobstructed aisle and room geometry. This fixture completes structures explicitly to test the layout.

Run `python barracks.py` for a controlled expansion on a cleared lot with ordinary workers and supplies. On seed 4242 nine people already had beds when the wing was ordered on day 4. Workers completed ten walls, a door and one bed by day 5 and the last citizen moved in. The regression fixture separately checks two-bed geometry, private housing and blocked access.

All three standard seven-day runs ended with ten housed survivors each. See [climate comparisons](CLIMATE.md#first-week-with-adaptive-barracks) for the six harsher starts.

## Housing access replay

Run `python housing_week.py > housing-access.csv` from the repository root for the three mountain seeds. Use `python housing_week.py --climate standard 4242` for one standard start. Each row pairs the dawn housing snapshot with the planner's decision that morning. A pending bed reduces the shortfall before a citizen can move in. Blank wood budgets mean the planner did not reach lot selection.

The manager tests the doorstep from the first living, conscious surface colonist, excluding the entire proposed footprint. This conservative test can miss routes through tunnels or access available to another worker. It cannot guarantee future access as buildings change. The audit lists rejected lot origins in search order and the first obstructing tile per blocked wing. Empty lists can also mean the search never ran.

## Expansion site comparisons

Run `python housing_week.py --climate desert 2 9` and `python housing_week.py --climate standard 8127` to revisit the paired cases. The starting origin and preferred lot appear on stderr. An audit entry with equal fallback and selected origins means the cheapest lot already qualified. A preferred lot can still be unaffordable. The annex count tracks orders, not confirmed occupancy. Use `python barracks.py` for the controlled worker and occupancy check.

[Daily comparisons](frontage-week.csv) cover three routine seeds across three climates and three paired replays against c65b989. Desert seeds 2 and 9 were selected because the rule changed the initial lot. They demonstrate behavior, not typical frequency. The standard 8127 comparison checks a food reserve change observed during routine testing.

## Wing versus standalone barracks

Compare [housing decisions](housing-choice.csv) with the rows marked frontage in [the previous runs](frontage-week.csv). Use `python housing_week.py --climate desert 2 9` and repeat with the standard, desert and mountain defaults. Each row records a dawn snapshot. A blank decision means the manager did not reach a wing comparison at dawn. When a wing is possible, housingChoice reports demand after pending beds, available resources after reserves, useful bed counts, project costs and the decision. A room with zero usable beds cannot compete. Work is construction effort, not elapsed time.

The first trial always preferred a funded three-bed room over a wing at four missing beds when food covered three days. On desert 2 it left one citizen unhoused on day 8, with 32–33 wood available on days 5–7 against a 34 wood minimum. Replaying with a wing at four missing beds housed everyone by day 7. The final evidence uses the revised desert pair. Earlier runs without an eligible wing never reached the changed condition.

## Isolating the desert 9 zoning conflict

Run `python zoning_trial.py > zoning-trial.csv` on the development branch from the repository root. [Daily readings](zoning-trial.csv) cover three fresh seven-day runs at the same landing site. The script instruments the HTML in memory and checks the first shelter origin. If an assertion about a source marker fails after an engine change, review the intervention before comparing results.

- **baseline** retains normal decisions and records both farm planners.
- **farms_only** ranks the first barracks' 20 potential wing tiles and future doorstep last for new crops. It also excludes this parent from wing selection, preserving the baseline's unavailable wing while changing farm positions.
- **farms_and_wing** uses the same crop preference and lets the manager build the wing.

Both experimental runs retain the farm target and fallback to the original tiles if needed. The script counts cumulative crop units from Farm jobs and cumulative goods delivered across the colony. Delivery volume and loads reflect demand as well as transport. Neither measures walking distance. Food-days also reflect purchases, consumption, spoilage and sales. See [interpretation](CLIMATE.md#desert-9-zoning-trial).

## Doorstep-only farm preference

Run `python -B doorstep_trial.py > doorstep-week.csv` from the repository root. The [daily observations](doorstep-week.csv) pair the current manager with a temporary preference applied to both founding and farm expansion. Each farm search ranks the cell immediately outside each planned Lab shelter door last. Within each group the original fertility and tie-breaking rules still apply. If alternatives run out, the planner can use the doorstep. Existing orders, crops and buildings stay in place. The test does not reserve wing space.

The harness runs a fresh page per policy and start. Both use the same in-memory counters. `doorstepFarmOrders` lists new farm designations at known doorsteps since the previous sample. `moveHours` sums in-game time steps spent by colonists in the movement routine, including retry steps, across all jobs. It measures colony-wide travel effort and cannot isolate the cost of crossing a particular tile. `outdoorSleepStarts` counts Sleep jobs entering sleep on the surface outside an enclosed room, including daytime sleep. It does not measure unique people, duration or nights. Harvest, delivery, movement and sleep counters are cumulative. More delivered goods can reflect higher demand.

## Early outdoor sleep on standard 8127

Run `python -B sleep_trace.py > sleep-starts.csv` for the [first two days](sleep-starts.csv). At each outdoor Sleep start the harness mirrors the normal bed eligibility check before routing. It also asks the pathfinder for a vacant indoor tile in company barracks, excluding structures, items, zones, plans, plots, living colonists and cells directly beside a door. Route length counts steps. The query neither assigns a tile nor checks future occupancy, temperature, bed access or whether the tile is a traffic bottleneck. The event columns through freeEligibleIndoor matched a second replay without this path query.

Fourteen starts occurred before the second dawn with three indoor beds built. Three more occurred before the third dawn with six built. All 17 had zero eligible beds free. The first 14 searches returned tile 2918 and the remaining three returned 2607. Routes ranged from 10 to 41 steps. These are repeated snapshots of potential space, not 17 places to sleep. The observation covers early founding only and cannot explain the historical winter deaths.

## Emergency shelter comparison

Use a fresh Lab landing and turn on adaptive development. **Seek a barracks floor when beds are full** starts checked. Clear it for the previous stay-put fallback. It affects future sleep plans only. Start a fresh map with the same seed and climate for each comparison. The setting is recorded as `floorRest` and is stored with Lab saves. The older zoning, doorstep and early sleep scripts explicitly select the historical fallback.

- `python shelter_regression.py` checks a natural reservation at 390 px width, conflicts, temperature, ownership, fire, the doorstep, interruption, save restoration and waking.
- `python shelter_trial.py` runs six paired weeks. Use `python shelter_trial.py --case standard/4242 --days 60` for the annual comparison. The script stops sampling a colony when nobody remains.
- In the CSV, `stay` disables the floor search and `shelter` enables it. Compare equal dawns. Bed, floor and outdoor ground starts count sleep episodes, including repeat attempts. A bed outdoors counts as a bed. This differs from the earlier doorstep study, which counted all starts outside. Reservations can outnumber floor sleep starts when travel is interrupted.
- Cold checks count damaging temperature samples. The sleeping subset includes all sleeping locations. In the Lab JSON, `sleepAudit.coldOnReservedFloor` counts the subset on reserved floors. Missing counters mean zero. Clearing Lab records resets the audit. Death events snapshot the job, sleep state, temperature, injuries and remaining standing population before cancellation.

The [week comparison](shelter-week.csv) uses the first seven days of the [annual pair](shelter-year.csv) for standard 4242. Both mountain shelter runs were repeated with the cold retry enabled. No sleeping cold damage occurred on the standard or desert starts, so their earlier runs never met the retry condition. The initial annual control bypassed the floor planner directly, equivalent to the unchecked Lab policy.

Run `python shelter_trace.py` for the [mountain 4242 search trace](shelter-search.csv). Each row is a failed attempt including retries. Clear tiles exclude structural conflicts and items. Free tiles additionally exclude reservations and people. Safe tiles pass temperature checks before pathfinding. The script prints the actual death event to stderr. See [results](CLIMATE.md#emergency-rest-trials).

## Disaster recovery checks

Run `python triage_regression.py` for a controlled blocked route, urgent hunger, bleeding priority, interruption and no remaining responder. The test checks the stock and health changes directly. Run `python shelter_trial.py --care --case standard/4242 --days 60` for dawn care counts with adaptive management and emergency floors enabled. The Lab JSON also tracks feeding visits, successful feeds and failed food withdrawals under medicalAudit. A visit can be interrupted. Successful feeds include food given during treatment.

The panel shows hungry downed citizens and active care jobs whenever someone is down. The warning means no living, non-jailed adult is on their feet. A standing adult may still be unavailable because of work, drafting, exhaustion or distance. A dawn snapshot can miss jobs completed between samples. Food-days include shop inventory, whereas bedside care uses shared stock.

The [annual comparison](care-year.csv) records counts immediately after the dawn step on cba4103 and the triage build. The historical hungryDown column counts all downed citizens under 35 food. The current hungryDowned diagnostic excludes jailed patients. Compare only overlapping days and check the [interpretation](CLIMATE.md#post-raid-care).

## Emergency staffing trials

In a fresh Lab start, enable adaptive development and **Emergency staffing after raids**. Use a fresh map for the off run. The experimental switch starts unchecked and controls new assignments only. Existing care jobs continue. Ordinary doctor jobs can still start during raids.

Run `python relief_trial.py` for three paired controlled exercises. Each starts on a cleared lot with one assigned doctor, one bleeding casualty and two stable hungry patients. It uses the actual job scheduler, existing provisions and ordinary travel. The clock measures in-game minutes until the first doctor job, each feeding and bleeding cessation. First assignment is measured when the job starts, before travel. The exercise ends after both patients eat and bleeding stops. Run `python triage_regression.py` to check coverage exclusions, active-raid deferral, interruption cleanup and unchanged priorities.

For a normal adaptive run use `python shelter_trial.py --care --staffing on --case standard/4242 --days 60` and repeat with `--staffing off`. The medical audit records temporary assignments, completed and interrupted visits, volunteers and all successful patient feeds. A volunteer is a helper with Doctor disabled. A completed treatment can include transport. Raid deferrals count checks with outstanding demand. Unsafe and unavailable counts refer to patient checks. These repeated checks are not unique people.
