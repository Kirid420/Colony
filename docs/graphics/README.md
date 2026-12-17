# Colony graphics review
[Continuous rock, terrain shadows and species-specific stumps](terrain/README.md)


Compare develop at 6b2267f with the first terrain and timber revision. Both builds loaded the same synthetic day-four save from the older build. The Lab managed seed 8127 through noon. Camera (40, 34), zoom 36, paused. The settler prompt stays open in both images.

| Chromium 156 | Before | After |
| --- | --- | --- |
| Desktop 1000 × 660 | ![Old terrain](before.png) | ![Blended ground and timber](after.png) |
| Touch emulation 390 × 800 | ![Original phone layout](beforephone.png) | ![Updated phone layout](afterphone.png) |

The dry ground west of the barracks now changes gradually between soil types. At normal zoom, timber corners show cut ends and occupied stock tiles have slatted bases. On desktop the objective clears Rosa's portrait. The narrower portrait strip scrolls sooner. The phone control panel still covers part of the lower barracks.

Median warm draw times over 21 calls after 13 warmups were 17.0 / 15.2 ms on desktop and 18.4 / 15.3 ms at phone size (before / after). These single runs measure JavaScript draw calls on a cloud machine. They exclude initial chunk creation and do not establish a speedup or physical phone performance.

Checked portrait selection, wheel zoom from 36 to 41.4 over the canvas, middle drag and a scripted wall placement with draws at noon, dusk and night. The first wheel attempt after selection did not zoom. Retesting over the confirmed canvas worked. The distant overview retains its simpler colors.

Next test cold chunk creation while panning through snow and desert. Compare workshop and home silhouettes with labels hidden, then inspect roofs and windows at dusk.

## Roofs and windows

Start with exposed interiors. Tap **Roof** for pitched terracotta or slate shingles, **Map** for blue coverage, then **Open** to see inside again. Roof color is decorative. Warm window glass follows dusk and does not indicate power or heating.

| Chromium 156 | Previous Roof button (71440e2) | First tap now |
| --- | --- | --- |
| Desktop noon | ![Old noon](original12.jpg) | ![New noon](roof12.jpg) |
| Desktop dusk | ![Old dusk](original20.jpg) | ![New dusk](roof20.jpg) |
| Touch noon | ![Old narrow noon](original12touch.jpg) | ![New narrow noon](roof12touch.jpg) |
| Touch dusk | ![Old narrow dusk](original20touch.jpg) | ![New narrow dusk](roof20touch.jpg) |

Both builds loaded the day-four seed 8127 save above. Four timber walls were changed to windows for this visual test (2677, 2835, 2847 and 3159). Camera (38,37), zoom 43, noon and 20:00. Same viewports as above. Verified the button cycle and room coverage after opening and restoring the west window at 2835. Also drew at zoom 8 and 50. Roofs obscure indoor occupants by design. Home labels can overlap north windows.

Median warm draw times over 15 calls after nine warmups, before and after, in ms: desktop noon 16.9 → 19.8, dusk 16.1 → 16.3, touch emulation noon 13.7 → 14.5, dusk 14.0 → 13.7. Concurrent regression tests made a separate run much slower. Profile larger settlements before extending the roof renderer. Next compare workshop and storage silhouettes without labels.

## Roof alignment corrections

Same scene and camera as above. The eaves now meet at wall centerlines. Window frames and full-size timber caps sit over the shingles. The previous south posts were only 58% of the northern width because the renderer used the visible log height to size them. Labels move away from north windows.

| Touch before (fc12986) | Touch after |
| --- | --- |
| ![Noon before](roof12touch.jpg) | ![Noon after](fitted12touch.jpg) |
| ![Dusk before](roof20touch.jpg) | ![Dusk after](fitted20touch.jpg) |

[Open interior](openTouch.jpg) · [Desktop noon](fitted12.jpg) · [Desktop dusk](fitted20.jpg)

Verified the three view modes, opening and restoring the west wall, and draws at zoom 8 and 50. The 390 × 800 control panel still obscures the lower right corner. Median warm calls in Chromium 156 took 19.1 and 15.9 ms on desktop, 16.1 and 15.0 ms in touch emulation at noon and dusk respectively. Next check irregular shared roofs and narrow rooms at fractional zoom.

## Stepped hall stress test

![Stepped hall with separate roof pitches](hall.jpg)

[Previous continuous ridge](single-ridge.jpg) · [Coverage](coverage.jpg) · [Interior](interior.jpg)

Run `python roof_regression.py` to recreate the current three views in Chromium. The temporary seed 8127 fixture uses 26 × 19 tiles at zoom 25.5 with eight windows, three doors, a stepped wing, an open courtyard and a shared annex wall. It tests rendering and enclosure directly, without simulating construction costs.

All 494 tile classifications matched the footprint, including 237 indoor tiles. Opening the west wall exposed the main room while the annex stayed covered. Repair restored coverage. Closing the two-tile courtyard gap made the courtyard an indoor room under existing rules. Reopening it restored the original footprint.

One ridge for the entire room put the crossing wing's ridge at its eave. Each continuous north-south span now gets a centered ridge. A one-tile step can still produce a narrow roof strip beside the annex. Test grouping those strips visually before changing room detection. A permanently open-air enclosed courtyard would need separate gameplay support.

## Overlapping roof sections

| Before | After |
| --- | --- |
| ![Exposed posts and side windows](previous-hall.jpg) | ![Large pitches over smaller wings](hall.jpg) |
| ![Previous barracks](fitted12touch.jpg) | ![Covered barracks](eaves12touch.jpg) |

[Desktop noon](eaves12.jpg) · [Desktop dusk](eaves20.jpg) · [Touch dusk](eaves20touch.jpg)

The roof renderer groups matching north–south spans and paints smaller footprints first. A larger pitch overlaps its neighbors and casts a short shadow. North and side eaves extend one tile over the wall, with a half-tile eave above the south facade. Only exterior openings with indoor space directly north and no indoor space directly south are redrawn on top. Open and Map still reveal all windows.

The 26 × 19 hall test checks the draw order of all 237 roof tiles and expects exactly two south windows and two south doors. The barracks comparison uses the same day-four scene as the alignment test. Its openings along the shared wall are hidden. The phone panel still obscures part of the bottom facade. Warm median draw times at noon and dusk were 25.3 and 16.5 ms on desktop, 17.4 and 14.6 ms in touch emulation. Profile larger settlements before adding further layers.
