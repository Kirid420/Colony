# Colony design and systems

The recovered design goal is a settlement that can sustain decades of emergent play. Citizens make independent decisions about work, property, household needs and trade. Player choices should matter even when workers manage routine logistics autonomously.

## Survival and player agency

The design goal is a viable strategy in harsh conditions, with genuine uncertainty about the outcome. A death, disaster or colony collapse can be a legitimate consequence of play. Investigate whether the player could see a risk, had time and resources to respond, and could carry out a sensible response through the actual game systems. Preserve rare, overwhelming events.

- **Hot deserts.** Test whether shade, cooling, compact housing, trade and careful use of scarce wood and food can sustain settlement through repeated summers.
- **Cold mountains.** Test whether shelter siting, insulation, fuel reserves, heated sleeping space and scheduling can sustain settlement through repeated winters.

These are long-term design targets. Confirm which interventions exist and work before crediting them. A Lab manager that never takes an available action can conceal a viable player strategy. Test preparation choices against the same starting conditions, across multiple seeds, with ordinary costs. Record failures as well as successes.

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

## Visual identity and the v0.89 overhaul

See the [first terrain and timber comparison](docs/graphics/README.md) for paired desktop and touch captures.

The earlier “Continue Colony Sim Development” discussion identified a graphical overhaul as the next step after v0.88. It called for a complete playable HTML game with compatible saves and screenshots captured during play. The discussion ended at planning. Some related systems now exist, so review their quality before scheduling replacements.

| Recovered goal | v1.50 inspection and acceptance check |
| --- | --- |
| Richer terrain and environmental detail | Capture adjacent ground types, vegetation and seasonal transitions at near and far zoom. Check for seams, distracting repetition and resources obscured by scenery. |
| Distinct buildings and architectural variety | Compare homes, workshops and storage side by side. Verify their functions remain recognizable without labels at ordinary play scale. |
| Connected walls, corners, windows and roofs | Inspect tileWall and roofAt. Build straight runs, corners, junctions and mixed materials. Add and remove windows and roof sections. Check both sides for gaps and stale edges. |
| Depth through lighting and shadows | Inspect buildLight, buildShadows and drawSunShadows. Compare the same camera at noon, dusk and night. Check indoor visibility and shadows after removing a wall. |
| More expressive citizens and animation | Observe idle, walking, carrying and working citizens at multiple speeds. Check foot placement, carried items and readability in crowds. Capture a short sequence for movement. |

**Evidence for review.** Use the same saved scene, zoom, camera, time and viewport before and after a visual change. Capture the running game on desktop and a narrow touch viewport. Record revision, browser, viewport, scene and frame timing. Check selection, panning, zoom and building placement. Store comparable screenshots with the feedback report. Keep personal save data private.

**Compatibility.** Test a copy of a pre-change save. Compare materials, research, construction progress, inventory and active jobs before and after loading. Verify subsequent simulation and another save/load cycle. Test older formats only where fixtures exist. No v0.88 save compatibility claim has been established.

## Housing as the colony grows

The adaptive Lab should follow the sequence a careful player might use. Check available shared beds and unfinished orders first. Fit another bed into a suitable shared room, keeping the entrance accessible. When capacity is still short, compare an attached room with a separate shelter. Keep the existing structure usable while people build. Respect private ownership and planned uses. Barracks should remain a temporary option while households pursue permanent homes.

The development build implements this for Lab-managed barracks. A two-bed addition shares an existing wall and doorway, with an aisle to a new entrance. Workshop expansions, changes to arbitrary player buildings and full floor-plan redesign remain future work.

### Choosing space for a future wing

The adaptive Lab compares lots when more than three beds are missing. It starts with the lowest-scoring reachable lot in the existing search. A clear four-row strip beyond the entrance earns up to eight score points, reduced by four times the strip's mean fertility. For ordinary clear sites, one extra tile of distance from the stockpile costs two points. A wing saves 15 wood compared with another perimeter, but holds at most two beds. The score is an experimental preference, not a conversion of wood into distance.

The manager checks the future doorstep with both footprints closed. It keeps the current fallback if no eligible improvement exists. Farms and other needs can still use the land. At construction time the manager rechecks demand, ownership, access, obstructions and supplies. There is no free clearing, land reservation or change to player construction.

### Choosing between a wing and a new barracks

When an eligible wing exists, the adaptive manager compares it with a reachable standalone site. It counts only missing beds that fit, using the same bed footprint test as construction. It deducts unpaid orders and the existing fuel reserve before comparing supplies.

| Full project | Beds | Wood | Planks | Construction work |
| --- | ---: | ---: | ---: | ---: |
| Shared-wall wing | 2 | 34 | 8 | 39 |
| Standalone barracks | 3 | 49 | 12 | 57 |

The standalone option must cover more demand, have enough materials for its beds, and cost no more wood or construction work per useful bed. Below three food-days the manager prefers the shorter wing to leave more time for provisioning. This threshold is experimental. Work values come from the building definitions and exclude walking, hauling and interruptions. The existing emergency food gate still applies. When no wing is viable, the ordinary founding and clearing rules still apply.

With exactly four beds missing, both choices require another project. The manager prefers a wing to retain 15 wood immediately and leave two beds for the next room. It cannot guarantee that a second wing will fit.

### Temporary rest in company barracks

Citizens still look for their usual eligible beds first. A surface colonist outside with no available bed can now seek a place on a company barracks floor. The search uses a maximum path cost of 32, allowing terrain and roads to influence the choice. A downed colonist, a colonist below 12 food, or someone already indoors or underground skips this detour. Without a suitable route the existing ground fallback remains.

A valid tile is indoors, outside private plots, clear of structures, items, zones, designations and people, away from fire and never directly beside a door. Before travel and on arrival the ambient temperature must avoid freezing for that species, without relying on a temporary warming effect. The heat check includes any active warming effect. Weather and loss of heating can still make a room unsafe during sleep.

The job reserves the destination, not the path. Other movers can pass through. Cancellation, waking and death release the reservation. Room ownership, enclosure, fire and reservation changes can interrupt the job. A reserved floor grants no bed heat, healing, faster rest, housing assignment or immunity to the ground-sleep mood penalty. The usual recovery and hunger rules apply. Other colonists may need to sleep outside while the spot is in use.

When an outdoor ground sleeper takes cold damage, the game checks again for an eligible indoor bed or barracks floor. After the first check it waits at least half a game hour between attempts. A successful move preserves recovery intent. A failed search leaves the existing sleep job intact. Travel still takes time and cold damage still applies.

### Emergency care after a raid

Doctors first try bleeding patients, then patients who need feeding and have less than 12 food. Next come downed patients with untreated conditions, other hungry patients, remaining downed patients, and routine visits. Distance breaks ties. A failed route leaves that patient unreserved so another responder can try. Doctors skip people being carried or abducted.

A feeding visit is available to a downed or bed-bound patient below 35 food without an active untreated condition. A caregiver must reach the patient and complete the visit. One ration is withdrawn from shared stock at completion, using the existing bedside supply model. There is no simulated trip to collect the ration. Interrupted feeding spends nothing. Feeding alone grants no healing and uses no medicine. A new injury cancels a feeding-only job so a treatment job can take priority. Ordinary treatment can still include food. No food appears automatically if everyone is down.

### Temporary emergency staffing

The Lab can dispatch extra help during adaptive fast runs. This experiment starts off. Ordinary doctor scheduling and player job priorities remain in force. The manager checks every two simulation seconds for downed citizens who are bleeding or below 25 food, excluding prisoners, people being moved and patients with a reserved caregiver. It prioritizes bleeding and urgent hunger. A live, standing raider pauses new dispatches, and nearby hostiles within ten tiles exclude a patient or helper. These checks do not guarantee safety along the whole route.

The helper must be awake, undrafted, on the same level, free of cargo, and have at least 60 health, 30 rest and 35 food. The manager can interrupt wandering, strolling, chopping, farming and mining. It tries nearer helpers first and uses medical skill to break ties. Only workers with Doctor enabled take emergency treatment assignments. Other adults can deliver a ration to a stable patient through the existing bedside feeding system. Each visit uses an ordinary patient reservation. Interrupted work is released and workers choose their next task normally. No job priority is rewritten.
