# Colony project memory

**Resume here.** The playable recovery point is [v1.50](https://github.com/Kirid420/Colony/tree/v1.50) (a084106), the supplied Logistics Optimization HTML. The tag preserves the original file as `index.html`. It establishes a rollback point. Logistics still needs targeted validation.

**Latest evidence** — All six seven-day runs completed. The [baseline](LAB.md) separates adaptive management from unattended play. Physical redistribution remains unverified.

**Next experiment** — Prove that a worker physically moves wood between two stores. Follow [the relocation test](KNOWN_ISSUES.md), capture before and after inventory, and check what the Lab exports. Do this before changing economic balance. A successful routine haul alone cannot answer this question.

**Recovered long-term goal** — The [graphical overhaul](GAME_DESIGN.md) remains a parallel design track. Capture real gameplay, compare terrain, buildings, connections, lighting and animation, and verify older saves before declaring it complete.

## Where decisions live

| Question | Record |
| --- | --- |
| What did earlier passes actually accomplish? | [History and evidence](CHANGELOG.md) |
| What should the simulation preserve? | [Design and systems](GAME_DESIGN.md) |
| Which problems need reproduction? | [Open investigations](KNOWN_ISSUES.md) |
| How do we compare builds? | [Lab protocol and baseline](LAB.md) |
| Which work comes next? | [Roadmap](ROADMAP.md) |
| How do I launch or recover the game? | [Run and recovery instructions](README.md) |
| How should a new coding session start? | [Contributor instructions](AGENTS.md) |

## Development cycle

1. Check the current branch, local changes, remote history and last tested revision. Preserve unfinished edits. Use a focused branch for experiments.
2. **Measure.** Reproduce one problem in the original game. Record the build, seed, policy, starting conditions and expected result.
3. **Analyze.** Identify the first divergence. Separate shortages, worker availability, transport delays and reporting gaps.
4. **Implement.** Change one cause at a time. Keep the standalone game, embedded Lab, graphics and mobile controls working.
5. **Validate.** Repeat the scenario and standard Lab suite. Compare like settings. Include failures, timeouts and skipped tests in the report.
6. **Publish and hand off.** Review the diff, merge tested work, push and verify the remote commit. Give a promoted release a new tag. Keep existing recovery tags intact.

## How to leave a usable checkpoint

Update this page's next experiment whenever priorities change. Append a short entry to the changelog covering the decision and reasoning, changed files, tested revision, measured outcomes, regressions, open questions and next action. Link larger results from LAB.md. For interrupted work, include the branch, last completed seed and command to resume. Preserve work on a branch before switching sessions.

Keep personal saves, raw chats and private links outside the public repository. Summarize project decisions with their source and confidence. When a new conversation contradicts earlier notes, record what changed and why.

**Fresh conversation prompt**

> Continue Kirid420/Colony. Read AGENTS.md and PROJECT_STATE.md, check the branch against GitHub, then resume the next experiment. Preserve the v1.50 recovery point and report measured results.

## Active stability candidate

Continue on [fix/stability](https://github.com/Kirid420/Colony/tree/fix/stability) for the crash, save, startup and Lab fixes. The [candidate review](https://github.com/Kirid420/Colony/blob/fix/stability/KNOWN_ISSUES.md) records the 17 findings, including the correction that two people froze and six were kidnapped. See [candidate tests](https://github.com/Kirid420/Colony/blob/fix/stability/LAB.md) for measured results.

**Before promotion**, investigate seed 4242. The adaptive candidate ended day 8 with two unhoused citizens versus zero in the tagged run. Compare clearance, construction orders and finished beds. Preserve the separate physical relocation experiment. The default branch still runs the original Lab-first HTML.

## Download channels
Continue game changes on develop, initially based on the f298704 stability candidate. See [publishing instructions](DOWNLOADS.md). The working dev download follows development publishes. Play Colony and Play Colony (with Lab) move together at tested milestones. The initial preview is available for testing while housing remains under investigation.
