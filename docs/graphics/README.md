# Colony graphics review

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
