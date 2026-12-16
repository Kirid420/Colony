# Colony feedback register

Use reported, confirmed, implemented, validated, deferred or rejected. Link evidence and explain any decision to defer or reject. An observation can be validated while its underlying cause remains open.

| Concern | Status | Evidence and follow-up |
| --- | --- | --- |
| Crash, recovery and downed interactions (1–4) | Validated in focused tests | regression.py exercises a failed path, step exception, recovery and fight guards. |
| Startup, autosave, HUD and effects (5–8) | Validated in focused tests | regression.py and smoke.py cover landing, continue, Lab autosave isolation and popup suppression. |
| Treasury accumulation (9–10) | Confirmed on one seed | Compare recurring income and expenses, export volume and actual upgrade purchases. Listed upgrades alone do not explain the balance. |
| Early raid cap (11) | Reported | Record actual spawn sizes with profile_lab.py. Check intended party size separately from successful spawns. |
| Limited adaptive policy (12) | Confirmed | Investigate winter heating first. Separate test management from player choices. |
| Replacement walls and site clearing (13–14) | Validated for the tested cases | A replacement order passed. All three colonies housed ten by day eight. Test severe damage separately. |
| Peaceful, seed and diagnostics controls (15–17) | Implemented | Browser controls and annual runs tested. Suppressing hostile events still allows weather, fire and illness. |
| Outdoor sleep during freezing conditions | Confirmed in five deaths | [Exposure findings](CLIMATE.md). Verify bed access and the cost of moving before changing the response. |
| Physical wood relocation | Validated for two cases | relocation.py checks competing claims, movement and an interrupted job. Full destinations and in-transit save restoration remain open. |

See [historical reports](KNOWN_ISSUES.md) and [measured results](LAB.md). Keep the prior account of two freezing deaths and six kidnappings distinct from new runs.
