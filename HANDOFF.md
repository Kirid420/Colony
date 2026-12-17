# Colony-Dev: handoff notes (17 Dec 2026)

Single-file HTML game. Open Colony-Dev.html in a browser. Based on revision 4937d7c.

## Done
- Menus: Build opens a vertical sub-menu; no bottom scroll bar; mouse wheel and arrows; centered titles; tile readout above the time panel.
- Building: real footprints (nothing overlaps), blueprints clear objects first, cut plants, build copy, wall-hugging, direction markers.
- Work orders on every station: suspend, assign to one person, reorder. Trestle renamed, new Workbench.
- Stockpiles: one object each, checklist filter, no pallets.
- Ground: soil, rich soil, sand, dirt, gravel, mud, clay. Rock types each have their own floor and boulders.
- Plots: rent per tile per day (default 0.25c), drag to resize, remove with compensation, land requests, inheritance. No heir: plot returns to the company and goes up for rent.
- Saves: failed saves now warn. Old saves load.
- Art: painted people and portraits, animals, boulders, grass that grows, sways and gets trampled.
- Speed: workers use short lists of relevant tiles (tilesOf) instead of scanning the whole map.

- 17 Dec small fixes: day number rolls at midnight, idle and no-stockpile alerts, darker white marble, names no longer stack, settler popup wording, "Below" button.
- 17 Dec, later: all 12 look-alike stations have their own art; finer gravel and soil; no more grass rows; settler popup sits at the top left.
- Species lean toward passions (SPPAS, rollPas). Humans are wildcards.

## Not done
- Drawing is still the heavy part on big maps at middle zoom (grass and ground layers).
- Buying plots outright (rent only for now).
- The in-game Lab was not updated or tested. It does not know the new ground types.

- Idea only, not designed: weekly taxes paid in person to the corporate manager at their office, with room for negotiation and drama.
- Open bugs: some loose goods are not picked up; mood drops fast early; blocky ground when the view jumps.

## Code pointers
- Jobs: tryJobCore, anyOf, tilesOf, seekOn, seekAdj
- Plots: plotAt (raise plotVer when a plot changes), setPlotRect, removePlot, chargeRent, dawnPlots
- People: drawPerson, figB, lookSheet, portraitOf. Animals: drawBeast. Grass: gh, growGrass, drawGrass
- Ground: getChunk, patchChunk, paintRockMass, paintEarth, stoneTypeAt
- Station art: wideView

## Follow-up build after the uploaded handoff
- Wildlife now draws in depth order with vegetation. Bears have a new three-quarter pose. Both deer variants have shorter lower legs. Mud uses darker wet banks and small reflective pools.
- The first Roof click shows upright wall finishes and windows. Map and Open retain the earlier views.
- Cut plants and trees previews orders while held. Release to queue. Trees get axes, plants and bushes get scissors. Stones and crystals still require taps. Chop trees stays selective.
- Chromium smoke test on a seeded small colony with staged terrain and a room checked the three roof states, wildlife draw order and mixed drag orders. Worker completion, saved games and the Lab remain unverified.
- Next review the visuals during live play, especially dense forests at middle zoom. Earlier open items above remain outstanding.
