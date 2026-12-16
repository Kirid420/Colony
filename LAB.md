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
