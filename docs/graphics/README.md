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
