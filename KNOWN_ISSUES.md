# Open investigations

These scenarios came from the earlier logistics review. They are pending tests. A missing result does not establish a gameplay defect.

## 1. Physical relocation and conservation

An earlier report counted thousands of ordinary deliveries and zero relocations. In the current HTML, delivery code increments `eco.storageRelocatedUnits` for a changed destination and `eco.relocationFallbacks` tracks fallback searches. Neither counter appears as a dedicated field in labSample. The similarly named `relocationsCompleted` occurs in a private repair path. Avoid using it as a proxy for moved stock.

**Controlled test.** In a disposable colony, place two reachable corporate containers. Allow wood in both. Put 75 wood in the lower-priority store, leave room in the preferred store and make a hauler available. Record initial totals, priorities, filters and outstanding reservations. Trigger a priority change and observe pickup, transit and delivery. Capture the worker, source, destination, quantity and timestamps.

Pass when the preferred store receives the expected quantity, origin stock decreases accordingly, the worker releases claims and no return loop begins. Account for loose goods, stores and carried cargo exactly once. Reconcile production, consumption, trade and spoilage separately. Check private balances remain unaffected. Repeat with the historical 300-unit container target and check actual per-type limits.

## 2. Regression scenarios

| Change during the test | Evidence required |
| --- | --- |
| Fill the destination or reject wood through its filter | Choose eligible space without overflow or loss |
| Block the warehouse route | Find an accessible store or wait safely without repeated futile searches |
| Reverse priority after assignment | Recheck eligibility and avoid circular transfers |
| Send two workers to the same stock | No duplicate claims or pickups |
| Interrupt or reassign a loaded worker | Preserve cargo, clear stale claims and resume or return safely |
| Save in transit and reload | Restore cargo, job, ownership, filters and priorities exactly once |
| Expand population or restrict supplies | Measure essential deliveries, abandoned work and time spent hauling under load |

## 3. Observability and performance

Track completed and abandoned jobs, delivery duration, utilization, time transporting goods, unresolved claims, unexplained losses and redundant transfers. Check repeated failed searches and distribution across workers before tuning AI. If a run stalls, time initialization, ticks, pathfinding, citizen decisions and adaptive management separately. Keep browser startup failures separate from engine timeouts.

Check whether repeated runs with identical seed and policy reproduce the same daily series. The source uses both seeded randomness and Math.random. Determine which calls affect game state before attributing a difference to a code change.

## 4. Visual continuity and legacy buildings

The v0.89 overhaul has no verified completion record here. Use the [visual checklist](GAME_DESIGN.md) to identify remaining work. Confirm that connection and roofing changes preserve costs, research requirements and material-specific fire behavior. Test with a copy of an existing save and keep the original available for comparison.
