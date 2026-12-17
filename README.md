# Colony v1.50.1 — Stability and housing

## ▶ Play Colony

Each ZIP contains **one HTML file**. Extract it and open the file in your browser.

| Download | What opens | Updates |
| --- | --- | --- |
| [Play Colony](https://github.com/Kirid420/Colony/archive/refs/heads/play.zip) | Choose a landing site and tap **Land** | At tested milestones |
| [Play Colony (with Lab)](https://github.com/Kirid420/Colony/archive/refs/heads/play-lab.zip) | Paused Lab diagnostics on seed 4242. Choose a fast run or close the panel to play. | Alongside Play Colony |
| [Working dev version](https://github.com/Kirid420/Colony/archive/refs/heads/play-dev.zip) | Choose a seed and climate to test [adaptive barracks](https://github.com/Kirid420/Colony/blob/develop/CLIMATE.md) in the Lab. | Each development publish |

**Climate testing in the working dev version** — Select Standard, Hot desert or Cold mountains next to Lab seed, then tap **Open Lab**. Use **Lab** beside the speed controls to run a simulation. Export your results before choosing **New Lab run**.

For a different test world, enter a **Lab seed** on the normal or dev start screen and tap **Open Lab**. Bookmark these links and download again for updates. Existing downloads stay unchanged.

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
