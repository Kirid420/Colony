# Winter sustainability experiment (pending)

Game source revision: 67869ab5b8478f10bcc63af7d2bf15ad35f28cf3. The experiment commit cbd320b changes the test harness and CI only; index.html is unchanged. No player downloads or recovery tags moved.

[GitHub Actions run 50774996511](https://github.com/Kirid420/Colony/actions/runs/50774996511) runs the paired normal-step annual trials. Each uses a fresh prepared spring settlement with five founders and 72 vegetable tiles, company retail/welfare on, ordinary player-mode engine, no Lab management and no threat suppression. The original scripted startup and fixed Math.random stream are retained; verify site/seed and identical pre-intervention samples before interpreting the pair as controlled. Both jobs preserve daily JSON lines as artifacts (even on failure if a file exists).

The intervention stages 250 hardtack, 300 wood and 10 individually stacked parkas in free indoor floor stock on day 46. These are one-time test supplies, not a normal-play free-resource mechanic; no resources are added later. Hardtack represents about 22.9 estimated food-days for five people before transport, exports, spoilage and consumption. This tests access given winter preparation, not the cost or feasibility of obtaining supplies. Food, fuel and clothing are bundled for this diagnostic; use additional single-factor trials to isolate any effect. The game retains its automatic shipment and winter reserve logic.

The harness now includes initial site, daily minimum sampled founder food and health, active founders, recorded deaths and absent founders, reserve food, fuel, coat count and founder job snapshots. The published prior study's missing founders cannot be retroactively classified.

Local execution did not start: system Chromium's executable is missing, Playwright's download was blocked, and the separate cloud browser could not access the local test server. The modified JavaScript passed node --check and git diff --check. Full-year results remain pending from Actions. No simulation outcome or gameplay fix is claimed.

## Next experiment / interpretation

1. Verify Actions jobs finish with 60 daily rows (day 2 through 61), matching seed/site and pre-winter history; note partial results or errors.
2. Compare founder survival/absence, sampled hunger, stock and clothing across winter. Trace first divergence. If food remains available while needs are unmet, inspect actual accessibility and work priorities; if reserves vanish, reconcile shipments, spoilage, purchases and pockets.
3. If losses persist with ample resources, separate threat-related losses and weather exposure from food delivery. Conduct focused scenarios and change one cause at a time.
4. If a fix is warranted, run the focused regression, paired annual comparison and Lab checks, then publish a tested development revision following DOWNLOADS.md. Do not promote this diagnostic branch or change production balance on unverified evidence.
