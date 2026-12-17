# Colony art profile

The existing painted people are the reference. Keep their faces, skin tones, clothes, poses and proportions intact. Review other assets beside a standing adult before changing the character renderer.

![Character, wildlife, berry and object lineup rendered from the game](reference.png)

## Drawing rules

Use the same scale throughout a scene. One reference tile is **64 CSS pixels**. These measurements describe the finished image at that zoom, before device pixel scaling. Rasterize each cached asset at its own native resolution. For example a furniture tile uses 96 source pixels, so its 1.6 px outline needs 2.4 source pixels.

| Element | At 64 px | Rule |
| --- | ---: | --- |
| Exterior silhouette | 1.6 px | Warm ink `#1d140d`, 0.025 tile. Match the combined thickness of any existing painted edge and the added outline. |
| Face, fold, joint or leaf | 0.8 px | 0.0125 tile. Limit high contrast lines to boundaries that explain form. |
| Person at close zoom | 1 px minimum | Retain the existing character halo from 34 px per tile. At lower zoom use the original painted person. Cached art scales down continuously. |
| Small contact shadow | 29% opacity | Warm `#130d08`. Center under the weight. An upright adult's contact ellipse has radii 0.20 and 0.07 tile. Use the game sun for long shadows. |
| Character scale | 78.08 px | Base drawing unit is 1.22 tiles before species and age multipliers. Adult feet sit 0.36 tile below actor coordinates. |
| Ground contact | 60.8 px | Standard prop root at 0.95 tile from the top. Keep the base fixed through growth, swaying and camera movement. Wildlife uses its existing 0.28 tile foot offset. |

**Angle.** Use orthographic views. Follow the front, side and back poses in `figB`. Keep verticals upright, parallel edges parallel and feet on a common line. As a design target for new box-like objects, show 20–30% of the visible height as the top plane and the remainder as the front. For curved surfaces use a shallow ellipse, roughly 0.35 height to width. Turn the exposed face when the player rotates an object. Preserve boundaries for placement, paths and floor overlays.

**Paint.** Start with one dark shape, a midtone body and an upper-left highlight. Put highlights on brows, shoulders, upper foliage and worn edges. Keep shadows warm against stone and cool under leaves. Use the five summer leaf values from `shrubSprite` as a ramp, from `#19271e` to `#a1bb58`. Reserve vivid accents for fruit, blooms, useful handles and lit openings. Separate fruit by value and shape as well as hue. Keep interiors of forms quieter than their outlines.

**Animation.** Keep the root planted. Derive local variation from the asset or tile ID. Never spend simulation randomness on decoration. Cache silhouettes and walk frames. Check mirrored poses for slipping hooves, stray outlines and detached carried items.

## Shadows and controls

Project a silhouette from its ground anchor using the current sun vector. Limit reach in tiles to 3.2 for trees, 2.05 for people, 1.85 for animals, 1.4 for wide furniture, 1.25 for single furnishings, 1.1 for shrubs and 0.85 for stones. The visible shadow can be shorter because the source frame includes transparent padding. Keep projected ink out of solid cells, enclosed rooms and the space immediately behind blockers. Disable sunlight underground and at night. Small loose goods and some low plants retain contact shading.

Use [folded paper](button-options.png) for controls. Keep tab names legible. Inside [Contracts](contracts.jpg) and Work, identify jobs with icons and show names on hover or focus. See [People](people.jpg) for stat spacing.

## Pass log and remaining work

| Family | In this pass | Next visual check |
| --- | --- | --- |
| People and portraits | Preserved as the reference. Shared the existing outline constants. | Compare side and back views while carrying or sitting. |
| Bushes and forage | New rooted branches, grouped leaf shapes, harvest amounts, fruit colors and seasonal variants. Mushroom patches use painted growth stages. | Check berry visibility at 24 px in dense woods and snow. |
| Trees, crops and wild plants | Added lighter silhouettes to cached foliage. Reduced grass density and height. Snow keeps the original tree size. | Simplify the busiest pine needles and check planted rows against wild growth. |
| Wildlife | Cached the atlas with a fine edge and added sun shadows. Revised bear fur and paws. Kept shorter deer legs and foliage depth. | Inspect all four walk phases against people. Animals still use mirrored views. Front and rear animal poses need individual drawings. |
| Furniture and stations | Standardized cached outer ink for one-tile and wide objects. Kept material colors and station details. | Redraw overly flat tops first, starting with tables, beds and work surfaces. Check four rotations and interaction points. |
| Architecture | Upright facade baseline uses the common ink width. Interior and coverage modes remain distinct. | Review long side walls, roof joins, corners and dusk windows on player buildings. |
| Stone, soil and water | Applied the prop contour to boulders. Kept the earlier wet mud and unoutlined ground. | Compare rocky transitions and water edges at three zooms. Avoid outlines between terrain tiles. |
| Loose goods and tools | Matched the painted item cache to the stroke rule. | Compare carried goods, stockpiles and menu thumbnails. Replace remaining placeholder shapes individually. |
| HUD, effects and world map | Retained the uploaded composition. Added tool feedback, shortcuts in titles and higher contrast for locked recipes. | Check damage, weather, alert readability and symbolic icons separately from physical world sprites. |

## Repeat the review

Run `node tools/art-review.cjs` from the repository root with Playwright and Chromium installed. Set `CHROMIUM` to a local executable if needed. It lands through the normal planet screen in an isolated browser and generates both pictures here. The sheet uses a neutral ground and disables long shadows. The [game capture](landing.jpg) records the original toolbar. See the Crew captures above for the current interface.

Compare outlines at 24, 42 and 64 px per tile. Verify a ripe and an empty bush, people in a crowd, animals on both sides of a tree, an active order and a rotated workshop. Reject clipped ink, floating feet, indistinguishable resource states or details that become visual noise at ordinary zoom. The sheet is a review aid. It does not certify every asset.
