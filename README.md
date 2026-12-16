# Colony v1.50 — Logistics Optimization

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
