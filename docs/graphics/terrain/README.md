# Terrain, shadows and tree harvesting

Compared with development revision 7273dfc in Chromium 156. The surface and mine now sample stone grain, fractures and mineral colors in map coordinates. Natural rock uses the sprite sheet for exposed edges. Ancient plasteel keeps its manufactured pattern. Ore markers stay on their own tiles.

| Scene | Before | After |
| --- | --- | --- |
| Standard 8127, 32.5 px per tile | ![Repeated center stone](prestandardclose.jpg) | ![Continuous rock](finalstandardclose.jpg) |
| Mountain 13337, 13.45 px | ![Mountain](premountainwide.jpg) | ![Revised mountain](finalmountainwide.jpg) |
| Mine, 20 px | ![Underground](premountainmine.jpg) | ![Revised mine](finalmountainmine.jpg) |
| Desert 4242, 32.5 px | ![Desert](predesertclose.jpg) | ![Revised desert](finaldesertclose.jpg) |
| Mountain, 24.25 px | ![Desktop](basedesk.jpg) | ![Revised desktop](checkeddesk.jpg) |
| Mountain, 390 × 800 | ![Phone](basephone.jpg) | ![Revised phone](checkedphone.jpg) |

Scenes use the same seed, camera and morning lighting per pair. The renderer was paused at 08:38. Some HUD clocks still show the previous UI update. At camera (37.4, 22.7), zoom 24.25, median of 17 warm JavaScript draw calls after 20 warmups went from 14.1 to 16.5 ms at 1000 × 660 and 12.8 to 14.5 ms in phone emulation. These are single cloud runs. Cold map draws still exceeded 60 ms. Profile cold panning and high zoom on a physical phone next.

## Stump comparison

| Trees | Immediately after chopping | Reloaded, wood removed for visibility |
| --- | --- | --- |
| ![Trees](trees.jpg) | ![Chop](chop.jpg) | ![Stumps](stumps.jpg) |

Top row shows oak, birch, pine, maple and willow. Bottom row shows acacia, jungle, dead, burnt and a pine sapling. Run `python stump_regression.py` to reproduce the staged harvest with the actual job handler. It checks shadow refresh, species and variant persistence, legacy decoding and clearing. Older generic stumps have no recorded species and use oak. Existing no-stump rules for palm, cactus, mushroom trees and underground harvests are unchanged.

## Other checks

[Stepped hall](../hall.jpg) · [Barracks at noon](homes12.jpg) · [Dusk](homes20.jpg) · [Phone noon](homes12touch.jpg) · [Phone dusk](homes20touch.jpg)

Checked a previous day-four save, the stepped hall, the landing screen, Lab diagnostics and Work priorities. The phone Work table still scrolls sideways, and controls can conceal the lower right of a building. Chunk boundaries use shared pixel coordinates. Straight cliff steps and deliberate stockpile, plot and order outlines remain. This sample does not cover every menu, weather event or device.
