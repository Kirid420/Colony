# First-year food checks

## Scenario

The [annual baseline](food-year.csv) used a01da6f, before the pantry changes. A disposable standard game started on day 1 with five founders, a prepared shelter, stove, meat rack, two root cellars, 72 outdoor vegetable tiles and supplies of 25 meals, 35 vegetables, 65 wood and five parkas. Farming, cooking and hauling each had one priority worker. Company retail and welfare were on. No Lab management. The script advances the game directly without responding to player prompts.

The 60-day run used 0.2-second steps for throughput. Normal play caps steps at 0.05 seconds. The [short spring check](food-spring.csv) used the patched game, 12 vegetable tiles and normal steps. It checks operation under a different load. It cannot isolate the effect of the patch. Neither run measures how players fare starting without buildings.

Rows give the day reached after each 24-hour period. Day 46 starts winter. Day 61 starts the following spring. Harvested vegetables, meals produced and spoiled food units are cumulative. The baseline omits losses inside containers. The hungry column counts hourly samples in which at least one living colonist had food below 20. Stocks are snapshots and exclude items in transit. Days estimates winter reserves. The baseline preserved count includes fresh fish and apples, so use it only as an older inventory measure. Health is the minimum among surviving founders.

## Reproduction

Run from the repository root with Playwright and system Chromium installed.

- `node tools/food-year.cjs` runs the prepared annual scenario on the current code.
- `DAYS=4 FIELD_WIDTH=2 node tools/food-year.cjs --normal` runs the short check.
- `node tools/pantry-check.cjs` exercises bin filters, capacity, spoilage totals, preservation, the winter countdown, status hints and shared automatic export limits.
- `node tools/winter-check.cjs` exercises hauling, clothing, fuel, interrupted cooking and meal consumption.

## Changes

A stockpile in a company room can use an unowned specialist bin. Personal chests and private plots retain their ownership rules. The hauling search and storage panel use the same stack capacity and category defaults as the destination. Ground and bin losses now contribute to one daily spoilage count.

The pantry credits fresh apples at 70% and fresh fish at 7% of their food value, provisional estimates based on their spoilage rates over a season. A root cellar adds up to 35 percentage points without exceeding the item's original food value. Cold-only recipes count when freezing. The automatic ship manifest protects one shared pantry reserve from the last four summer days through winter, alongside the existing calorie floor. The estimate is conservative when workers can take food from either floor storage or cellars. It applies at manifest creation, so later consumption can still reduce reserves.

## Focused results

- In the same mixed ground and bin spoilage check, 17 food units disappeared. The previous counter reported 3 and the patched counter reported 17.
- A selected worker fetched four vegetables from a company cellar and produced three portions of chuño in freezing weather. The warm-weather pantry excluded the cold-only recipe.
- In a separate day 47 test with five founders, automatic exports enabled and zero manual vegetable reserve, the old ship manifest requested 62 vegetables during a projected winter shortfall. The patched manifest requested zero. With 1,745 vegetables available it requested 815, down from 1,453. These are requested loads. Actual shipment depends on haulers reaching the ship.
- The patched four-day 12-tile spring check ended with all five founders, 346 vegetables harvested cumulatively, 65 meals produced, one recorded food loss and 31 meals in stock. No sampled hunger below 20.

## Baseline outcome

All five founders reached day 61. The colony recorded 23,869 vegetables harvested and 709 meals made. Stored vegetables fell from 1,745 on day 47 to 148 on day 48. The baseline did not record actual exports, so the fraction attributable to shipping is unknown. The stored ingredients no longer supported a batch by day 55, stored meals reached zero on day 58 and estimated winter reserves were empty on day 59. Personal supplies and other food sources were not measured. The parka count also fell to zero by day 60. Check clothing replacement separately.

Next run a paired full-year comparison at normal step size with all ship deliveries, spoilage, worker pockets and unhauled crops counted separately. The short patched checks do not establish full-winter survival after the change.
