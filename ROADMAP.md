# Development priorities

## Proposed v1.50.1 infrastructure milestone

- [x] Preserve the original game and publish recovery instructions.
- [x] Recover development history, Lab protocol, design goals and open concerns.
- [ ] Validate physical relocation and conservation using [controlled scenarios](KNOWN_ISSUES.md). Record which historical safeguards work in this file.
- [ ] Make the standard three-seed run selectable in smoke.py, retaining the original quick check. Preserve comparable summaries and report early exits.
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
