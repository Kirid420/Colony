# Development priorities

## v1.50.1 infrastructure milestone

- [x] Preserve the original game and publish recovery instructions.
- [x] Recover development history, Lab protocol, design goals and open concerns.
- [x] Validate corporate chest relocation, interrupted delivery and competing claims. See [remaining scenarios](KNOWN_ISSUES.md).
- [x] Run three adaptive seeds by default and retain the two-policy quick check.
- [ ] Establish repeatability, a seasonal baseline and longer endurance results. Consider GitHub Actions for short tests after runtime and dependencies are predictable.

## After logistics validation

1. Review food reserves, spoilage, housing and seasonal agriculture against worker availability. Compare corporate and household outcomes, including wages, purchasing power, healthcare and family continuity.
2. Revisit employment, adaptive land use, maintenance and sustainable production under population growth. Use measured regressions to set the order.
3. If maintenance becomes difficult, extract small modules behind tests. Start with reporting, then consider simulation, AI, logistics, economy, world generation, rendering, UI and assets. Retain a single downloadable HTML build and check mobile behavior.

These are proposed priorities. No v1.50.1 release has been promoted. The earlier 32- and 64-day stress runs and eight-seed sustainability report remain useful comparison targets if their setup can be recovered.

## Parallel design track — graphical overhaul

The v0.89 visual plan predates the logistics work. Keep it visible alongside simulation priorities. First capture a playable reference scene and assess all five [visual goals](GAME_DESIGN.md). Then prioritize the largest observed problems, one visual system per pass. Attach in-game comparisons, verify save compatibility and repeat simulation checks before promotion.

## Simulation runtime

Use Git and Python for development and headless Chromium for end-to-end checks. Fast Lab skips normal frame drawing. Profile initialization, simulation ticks, pathfinding, daily sampling and export separately before moving code. If tick cost warrants it, extract a shared JavaScript simulation module and benchmark it under Node against the browser on matching seeds and policies. Verify daily outcomes and event counts before trusting a second runner. Keep browser coverage for saves, controls, rendering and downloads.

## Long-term settlement viability

1. Compare standard, hot desert and cold mountain starts using the same seed list. Record the actual site, threat settings, seasonal extremes, food, housing, cash, losses and cumulative exposure.
2. On each challenging map, compare baseline decisions with one paid intervention at a time. Separate missing capabilities in the manager from mechanical bottlenecks. Check what the UI tells a player before the critical decision.
3. Repeat across several full winters and summers. Track the distribution of outcomes, time to failure, recovery after losses and recurring costs. Keep unlucky outcomes in the sample. Avoid tuning one seed to a perfect survival rate.

## Roofing and upper floors

1. Require materials for roof construction and upgrades. Quote quantities by area, pitch and finish. Reserve stock and assign hauling and roofing work. Keep the existing covering until completion. Refund unused materials on cancellation. Preserve existing roofs on save migration. Decide how to source copper and thatch before enabling costs.
2. Separate structural decks from weatherproof coverings. A flat roof needs support and drainage. A terrace also needs access and edge protection. Mark open courtyards explicitly.
3. Add above-ground levels without changing underground save indices. Model supports, ceiling, floor and exposure per cell. Add stairs, pathfinding, hauling, visibility, room detection and level controls. A supported deck can become an upstairs floor. Strip covering only over the new footprint and retain roofs or terraces around it.
4. Test partial second stories on the courtyard building. Verify invalid spans, stair removal, shadows, rain shelter, evacuation and save round trips. Upper-floor previews remain illustrative.

## Next normal-play priority after 28b

Verify first-winter food, fuel and clothing delivery in a normal colony. Follow stock through pickup, interrupted work, filtered or full storage, cooking and consumption. Include a save mid-haul. Measure unmet needs alongside physical stock. See [28b review](docs/CLAUDE-28B.md).

Roof follow-up covers nonrectangular terraces and dormers, automatic building-specific style choices, and occupied attics. Current style choices are cosmetic. Structural work follows the upper-floor plan above.
