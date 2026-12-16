# Colony design and systems

The recovered design goal is a settlement that can sustain decades of emergent play. Citizens make independent decisions about work, property, household needs and trade. Player choices should matter even when workers manage routine logistics autonomously.

## What to preserve

- Follow goods from production through collection, transit, storage, sale and consumption. Keep corporate inventory distinct from private property. Reconcile changes against real sources and sinks.
- Evaluate wages and businesses alongside food access, health, housing, families and generational continuity. A growing treasury alone says little about household welfare.
- Let shortages and failures emerge. Avoid grants or hidden advantages introduced solely to improve benchmark results. Label controlled test fixtures separately.
- Preserve original art, mobile interaction and the downloadable single-file game. Check touch controls alongside desktop controls after UI changes.

## Source map for v1.50

Search [index.html](index.html) by identifier. These landmarks describe implementation, while the principles above describe intended behavior.

| Area | Entry points | Question to trace |
| --- | --- | --- |
| World and founding | genPlanet, labFound, labDevelop | Which starting conditions and adaptive decisions shape the colony? |
| Time and population | step, dawn, laborDawn | Which changes happen each tick and which occur daily? |
| Transport and storage | cargoDestination, sweepReservations, stock | Who owns the goods and which destination remains eligible? |
| Agriculture and industry | labFarmExpansion, ingredientDemand, recipesReady | Is demand blocked by supply, access or production capacity? |
| Economy and households | labCashFlow, labWealth, familyAudit | How are costs, income and household outcomes distributed? |
| Interface and evidence | frame, labUI, labRun, labRecord, labAnnual | What does the player see and what survives export? |
