# Colony · Development builds

**[Download the working dev version](https://github.com/Kirid420/Colony/archive/refs/heads/play-dev.zip)**

Extract the ZIP and open **Colony-Dev.html**. The browser tab shows the source revision. Download again after an update. Files already on your computer stay unchanged.

### Latest changes

[Art profile and reference sheet](docs/graphics/character-style/README.md) · [Contracts and hover help](docs/graphics/character-style/contracts.jpg) · [People](docs/graphics/character-style/people.jpg)

- Open **Crew** for Work, Schedule, Contracts and People. The toolbar keeps its labels. Folded paper marks buttons and rust red marks the active choice.
- Hover over a job icon in Work or Contracts to see its name. Hover over **?** for explanations. Select a name in Contracts for pay details, bonuses and negotiation.
- People shows each person's current activity beside their name and age, followed by mood, food, money and housing.
- Shadows follow the silhouettes of moving people and wildlife, trees and selected props. Walls, doors, windows, rock and enclosed rooms block projected silhouettes.
- New seasonal bushes with visible berry clusters, quieter grass and consistent warm outlines on wildlife, plants and furniture.
- Use **Build** for the vertical construction menu. Find **Help & saves** under **More** or **Manage** on small screens.
- Painted colonists and portraits, revised wildlife, foliage depth, mud and upright walls in roof view.
- Drag **Orders → Cut plants and trees** to preview and queue work. Axes mark trees and scissors mark smaller plants.
- Station orders, stockpile filters, property rental, construction footprints and new terrain from the uploaded development build.

| Download | Contents |
| --- | --- |
| [Working dev version](https://github.com/Kirid420/Colony/archive/refs/heads/play-dev.zip) | Latest playable changes from [develop](https://github.com/Kirid420/Colony/commits/develop) |
| [Play Colony](https://github.com/Kirid420/Colony/archive/refs/heads/play.zip) | Previous stable milestone, v1.50.1 |
| [Play Colony (with Lab)](https://github.com/Kirid420/Colony/archive/refs/heads/play-lab.zip) | Diagnostics for the same stable milestone |

**Start here for development** — [Colony project memory](PROJECT_STATE.md)

The v1.50 tag preserves the supplied Colony-v1.50-Logistics-Optimization.html byte for byte as index.html. The development branch includes subsequent fixes.
SHA-256 `0bb679bdb1ea7a945a2d44fae4eb7b0cf267b01ac653e4d5f72849e9b04c36d8`

## Run locally

From this directory run `python -m http.server 8000 --bind 127.0.0.1` and open
http://127.0.0.1:8000/ to choose a landing site or continue an autosave.
For a separate simulation choose **Open Lab** with a positive seed, or visit
http://127.0.0.1:8000/index.html?seed=4242 directly. Lab play skips dawn autosaves.
The founding scenario starts paused. Open **Lab**, optionally enable adaptive management,
choose **Fast run 7 days**, then use **Export JSON** to download diagnostics.
The repository preserves game code and embedded assets. Keep personal saves separately.

## Verify and recover

With Python and Playwright installed (use `python -m pip install playwright` and
`python -m playwright install chromium`), run `python smoke.py` from this directory.
It checks three adaptive seven-day runs, autosave isolation, daily records and JSON exports in headless Chromium.
Use `python smoke.py --quick` for the original pair of management modes.
Run `python regression.py` for focused browser checks including a deliberately injected step error.

To recover the original v1.50 snapshot in a new folder, run
`git clone --branch v1.50 --depth 1 https://github.com/Kirid420/Colony.git Colony-recovery`.
