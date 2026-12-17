# Climate investigation

## How to test

Use the [working development download](https://github.com/Kirid420/Colony/archive/refs/heads/play-dev.zip). Select a Lab seed and climate on the landing screen, tap **Open Lab**, then **Lab** beside the speed controls. Choose your management policy and threat setting. Export JSON before restarting. The previous benchmark downloads remain available for comparison.

For automation on develop, run `python profile_lab.py 4242 7 --climate desert`. Substitute `mountain` or `standard`, vary the seed and change 7 to 60 for a full year. Add `--peaceful` to suppress new raids and manhunter packs. Weather and illness still apply.

## What the settings mean

- Standard keeps the previous selection nearest a projected 26°C summer.
- Hot desert selects a desert cell with map temperature at least 20°C, closest to 26°C.
- Cold mountains selects a mountainous cell (hill class 3) below 5°C, closest to −3°C.

These are site-selection criteria. Actual outdoor temperatures depend on season, weather and time. The Lab uses the generated environment and the same founding rules. A missing climate prompts a different selection. Changing the site also changes resources and terrain, so this is a comparison of starting conditions.

Exposure counters aggregate each citizen's periodic temperature checks. Cold counts checks that applied damage. Heat counts checks that triggered discomfort. Compare fractions of samples because deaths and other changes affect sample counts. The latest cold sample includes time, location, temperature, job, sleep state and heating context. A fuel flag alone cannot establish access to heat.

## First-week observations

Adaptive management, normal threats, one run per combination. [Measurements](climate-week.csv) include site IDs and exposure counts. These runs cover the start of spring. They cannot establish long-term viability in either climate.

| Seed | Climate | Population | Unhoused | Food days | Cold damage checks | Heat discomfort checks |
| --- | --- | --- | --- | --- | --- | --- |
| 4242 | desert | 10 | 6 | 4.60 | 0 | 3854 |
| 4242 | mountain | 9 | 4 | 4.40 | 3057 | 0 |
| 8127 | desert | 10 | 4 | 5.42 | 0 | 2269 |
| 8127 | mountain | 10 | 0 | 7.36 | 2304 | 0 |
| 13337 | desert | 10 | 2 | 5.77 | 0 | 3169 |
| 13337 | mountain | 8 | 6 | 11.02 | 3722 | 0 |

All three mountain deaths were freezing deaths during outdoor sleep, on day 3 for seed 4242 and days 4 and 5 for seed 13337. The desert colonies all kept their starting population but had two to six unhoused citizens. A high food-days figure can reflect fewer consumers.

## Annual replay and outstanding questions

The standard 4242 replay matched the [v1.50.1 daily observations](annual-v1.50.1.csv) on population, treasury, beds, unhoused count and food days at all 60 dawns. On day 46, citizens 5 and 1 died during outdoor sleep at tile temperatures of −7°C and −8°C. Both lacked local heating. The colony fuel flag was enabled. Their effective cold readings were −7°C and −15°C after species and warmth adjustments.

All five observed freezing deaths occurred while sleeping outside. In index.html, planSleep falls back to sleeping in place when no qualifying bed is reachable. The cold-response branch of upd excludes sleeping citizens from seeking warmth. We do not yet know which beds were accessible when these jobs began, or whether other injuries made travel impossible. Trace those decisions before intervening.

The replay logged actual raid groups of 1, 6, 7, 6 and 4 on days 4, 24, 29, 43 and 49. This run did not reproduce an eight-person raid. The 60 closed ledgers recorded 23,343c in exports, 2,824c in store sales, 1,292c in income tax, 12,601c in wages and 402c in supplies. Exports dominated revenue. The net of 14,456c differs by 186c from the treasury increase of 14,270c. The ledger rolls over before dawn payroll. Capture both the closed and current ledgers to reconcile the boundary before diagnosing an accounting error.

## First week with adaptive barracks

Compare [earlier daily results](climate-week.csv) with [the same seeds after the housing changes](barracks-week.csv). Each pair shows survivors / unhoused at dawn on day 8 from ten starters.

| Seed | Desert before | Desert after | Mountain before | Mountain after |
| --- | --- | --- | --- | --- |
| 4242 | 10 / 6 | 10 / 1 | 9 / 4 | 9 / 0 |
| 8127 | 10 / 4 | 10 / 1 | 10 / 0 | 10 / 0 |
| 13337 | 10 / 2 | 10 / 0 | 8 / 6 | 10 / 4 |

None of these six runs planned a wing. Shared beds saw use, so evaluate expansion separately. The sample covers one week and cannot establish long-term viability or explain individual deaths.

## Mountain access replay

Compare [daily housing decisions](housing-access.csv) with [the previous week](barracks-week.csv). On day 4 of seed 13337 the old manager chose lot 1979. A worker could not reach its entrance and all 19 pieces remained unfinished through day 8. The access check skipped 1979 and 1899. The replacement shelter brought housing from six to eight by day 5. All ten survived the week. On day 8 the remaining wood budget was 24, below even the 34 needed for a wing. A bed, bush and terrain obstructed the three possible extensions.

Day 8 housing on seeds 4242 and 8127 remained 9 of 9 and 10 of 10 survivors respectively. One death on 4242 persisted. No mountain colony built a wing. See the [replay instructions and limitations](LAB.md#housing-access-replay).

## Allowing space for a wing

[Daily results](frontage-week.csv) compare c65b989 with the frontage preference. Values show previous → new. All ten survived in each paired case.

| Start | First wing order day | First dawn fully housed | Day 8 food days | Day 8 cash |
| --- | --- | --- | --- | --- |
| Standard 8127 | 4 → 2 | 5 → 5 | 6.06 → 4.56 | 1194 → 1105 |
| Desert 2 | 5 → 2 | 7 → 8 | 6.59 → 6.63 | 711 → 857 |
| Desert 9 | none → 2 | 8 → 7 | 5.25 → 5.20 | 1315 → 957 |

The two desert starts were chosen for changed first lots (2758 → 2687 and 2681 → 2758). Earlier extensions had mixed effects. A wing adds two beds while another barracks can add three. Compare the next bed deficit after each purchase before increasing the preference.

On the routine seeds 4242, 8127 and 13337, all 30 standard survivors were housed. Desert had 28 of 30 housed and mountain had 27 of 29 housed. No wing orders occurred in those six harsh starts. One mountain death persisted on 4242.

## Housing project comparison

Compare the [new decisions](housing-choice.csv) with [9bc9dcc](frontage-week.csv). The table covers the three starts where the planner could choose a wing. Each pair shows previous → new. Summing the unhoused count at seven dawns gives equal weight to each day and does not measure time asleep outdoors.

| Start | Sum of unhoused counts | First dawn fully housed | Day 8 food days | Day 8 cash |
| --- | --- | --- | --- | --- |
| Standard 8127 | 14 → 13 | 5 → 5 | 4.56 → 6.50 | 1105 → 1001 |
| Desert 2 | 20 → 19 | 8 → 7 | 6.63 → 6.76 | 857 → 757 |
| Desert 9 | 18 → 18 | 7 → 8 | 5.20 → 4.60 | 957 → 1125 |

Desert 9 housed more people early but finished later. On day 4 the original wing space was obstructed. Test whether placing storage elsewhere preserves expansion choices without lengthening supply trips. The paired cases were selected for relevant decisions and cannot establish a general survival benefit.

## Desert 9 zoning trial

The founding manager assigned vegetable plots on day 3 at tiles 3160, 3159 and 3161. Tile 3160 is directly outside the first door. The others occupy the proposed wing's bed positions. The day 4 audit reports only the first conflicting tile in its scan. The trace confirms farming caused this conflict. It does not establish that zoning blocked travel.

[Three replays](zoning-trial.csv) with the [test harness](LAB.md#isolating-the-desert-9-zoning-conflict) reproduced the original housing, population, wing orders, food and cash history in the baseline. All ten survived each run. Farm areas reached 40 tiles by day 3 in every run. Totals below are through dawn on day 8.

| Desert 9 policy | First fully housed | Crops harvested | Goods delivered | Food days | Cash |
| --- | ---: | ---: | ---: | ---: | ---: |
| Current game | Day 8 | 263 | 1618 | 4.60 | 1125 |
| Move crops, keep first wing unavailable | Day 7 | 262 | 1541 | 6.17 | 945 |
| Move crops, allow first wing | Day 8 | 256 | 1553 | 3.95 | 1527 |

With the first lot clear, the manager ordered a two-bed wing on day 4. Two people lacked housing on days 5–7. With the same farm preference and the wing disabled, one person lacked housing on days 5–6 and everyone was housed on day 7. The wing run finished with the most cash and least food.

Keep the current rules pending a broader comparison. A clear frontage enables expansion but did not accelerate housing here. Next test a preference for keeping just the entrance clear, independently of the remaining wing tiles. Compare travel time, goods delivered, crop output and nights slept outdoors across several climates before reserving land.

## Doorstep-only comparison

The [paired replays](doorstep-week.csv) covered seven days each on standard 4242 and 8127, mountain 4242 and 13337, and desert 2 and 9. Across all 42 baseline dawns, population, housing, wing orders, food and treasury matched [the prior run](housing-choice.csv). Only desert 9 assigned a crop to a doorstep. Results on the other five starts were identical across all recorded measures.

| Desert 9 through dawn on day 8 | Current | Rank doorstep last |
| --- | ---: | ---: |
| First fully housed | Day 8 | Day 8 |
| Outdoor sleep starts | 6 | 6 |
| Movement hours across colonists | 583.20 | 585.58 |
| Crop units harvested | 263 | 257 |
| Goods delivered | 1618 | 1730 |
| Food days | 4.60 | 5.00 |
| Cash | 1125 | 1102 |

Keep current farm ranking. The [doorstep preference](LAB.md#doorstep-only-farm-preference) changed one plot order without improving housing, outdoor sleep or total movement time. One affected start is insufficient to estimate overall economic value. The earlier full-wing test addressed a different constraint.

The [sleep trace](LAB.md#early-outdoor-sleep-on-standard-8127) suggests testing temporary indoor rest where beds are unavailable. Account for competition over the same tile and check exits, temperature, reservation release and travel costs.

## Emergency rest trials

[Six paired weeks](shelter-week.csv) compare the previous ground fallback with seeking a reserved floor. Each pair shows previous → shelter. Episodes count starts on outdoor ground, excluding beds. Damage checks count repeated temperature samples during sleep.

| Start | Outdoor ground episodes | Sleeping cold damage checks | Unhoused at dawn 8 |
| --- | ---: | ---: | ---: |
| Standard 4242 | 25 → 5 | 0 → 0 | 0 → 0 |
| Standard 8127 | 17 → 10 | 0 → 0 | 0 → 0 |
| Desert 2 | 15 → 7 | 0 → 0 | 0 → 0 |
| Desert 9 | 6 → 4 | 0 → 0 | 0 → 0 |
| Mountain 4242 | 27 → 6 | 634 → 184 | 0 → 5 |
| Mountain 13337 | 13 → 5 | 76 → 21 | 2 → 4 |
| Total | 103 → 37 | 710 → 205 | 2 → 9 |

Both policies had 59 survivors out of 60. On mountain 4242 citizen 2 froze while sleeping outside under both policies. With shelter enabled the [failed searches](shelter-search.csv) at tile 2832 found no free eligible floor. At death the tile was −7°C. Twenty-seven colony-wide cold retries on this map produced no move. Mountain 13337 recorded one move in four retries.

Temporary shelter is not housing. On mountain 4242 a third room was only ordered at dawn 8. On 13337 the first wing was obstructed by zoning, the second by terrain, and the manager had 32 wood available. Test construction sequencing and worker availability before promoting the feature.

### Annual stress test

Both [standard 4242 runs](shelter-year.csv) ended before the requested 60 days. The control reached zero at dawn 60 following bleeding, infection and starvation. With shelter, eight citizens died during the day 39 raid and its aftermath. The two survivors subsequently starved, leaving zero at dawn 45. Neither run recorded cold damage during sleep. These paths diverged long before winter. One pair cannot attribute the raid outcome to sleeping arrangements. The older day 46 freezing incident did not recur on this build.

Next capture downed and standing counts, doctor availability, access to food and raid timing across multiple seeds. Reported food-days can rise as population falls even if nobody can move supplies.

## Post-raid care

[Standard 4242 observations](care-year.csv), adaptive with shelter on, threats enabled. Both runs started with ten citizens. The earlier build lost eight during the day 39 raid and its aftermath. At dawn 40 both survivors were down. By dawn 42 both were hungry with 15 reported food-days, no standing helper and no active care job. Deliveries stayed flat. Both eventually starved. The run ended at dawn 45.

The triage replay diverged by dawn 20, before the original disaster. It had eight survivors at dawn 45. A later raid left six survivors, all down at dawn 53. By dawn 54 five were hungry. At dawn 55 one was standing and one care job was active. By dawn 56 five were standing and one had frozen. Five survived to dawn 61. The run recorded three bleeding deaths, one raider kill and one freezing death. This is one divergent pair, not an estimate of lives saved by triage.

[Mountain replays](care-mountain.csv) on 4242 and 13337 matched every shared field of the previous shelter runs across 14 dawns. Housing delays and the 4242 freezing death remain open. See [care checks](LAB.md#disaster-recovery-checks) for reproduction.

## Emergency staffing

[Three controlled pairs](staffing-drill.csv) used one doctor, one bleeding casualty and two hungry patients. Times are simulated minutes from the start until both hungry patients had eaten. The on runs each used two temporary volunteers.

| Standard seed | Ordinary scheduling | With emergency staffing |
| --- | ---: | ---: |
| 4242 | 38.64 | 16.20 |
| 8127 | 24.00 | 8.88 |
| 13337 | 35.16 | 10.08 |

The first assignment occurred on the first tick in every case. The improvement came from feeding in parallel with treatment. This clear-lot exercise omits combat, long travel and competing construction work.

The [natural replay file](staffing-replays.csv) distinguishes ordinary scheduling (off), an early policy allowing new dispatches during raids (early), and the opt-in experiment that defers them (guarded). Blank counters were not recorded. The 4242 off history comes from the prior triage run, which sampled active doctors and hunger immediately after the dawn step. The newer harness samples at dawn within the step. These timings can differ by one tick.

On standard 4242 the early policy's only extra assignment was interrupted. All six remaining survivors were down at dawn 53 and the colony was lost by dawn 58. Ordinary scheduling previously finished with five alive. This pair motivated the raid pause. It does not establish what caused the individual deaths.

With the raid pause, standard 4242 finished 60 days with five survivors and standard 8127 finished 30 days with ten. Neither replay assigned an extra helper. Both matched ordinary scheduling at each dawn for population, downed count, treasury, deliveries and reported food-days. Seed 4242 logged 106 raid deferrals and 1,998 patient checks with no eligible helper. Seed 8127 had three raid deferrals and no unavailable checks. These counters include repeated observations of the same crisis. Faster parallel feeding in the controlled exercise has yet to translate into an observed survival benefit. Keep the policy off by default.

Next distinguish nobody standing from a lack of eligible helpers because of distance, task, hunger, exhaustion or qualification. Examine the time between the first adult recovering and the next successful patient feed before widening eligibility.
