# Colony v1.50 — Logistics Optimization

## ▶ Play Colony

**[Download Colony — game only](https://github.com/Kirid420/Colony/archive/refs/heads/play.zip)**

Extract the ZIP, open **Colony.html** in your browser, choose a landing site and tap **Land**. The stability preview includes all artwork and game code in that one file.

On Android, you can also long-press [Colony.html](https://raw.githubusercontent.com/Kirid420/Colony/play/Colony.html) and choose **Download link**. A regular tap may show the source code.

**Start here for development** — [Colony project memory](PROJECT_STATE.md)

The supplied Colony-v1.50-Logistics-Optimization.html is preserved byte for byte as index.html.
SHA-256 `0bb679bdb1ea7a945a2d44fae4eb7b0cf267b01ac653e4d5f72849e9b04c36d8`

## Run locally

From this directory run `python -m http.server 8000 --bind 127.0.0.1` and open
http://127.0.0.1:8000/index.html?seed=4242 in a browser.
The founding scenario starts paused. Open **Lab**, optionally enable adaptive management,
choose **Fast run 7 days**, then use **Export JSON** to download diagnostics.
The repository preserves game code and embedded assets. Keep personal saves separately.

## Verify and recover

With Python and Playwright installed (use `python -m pip install playwright` and
`python -m playwright install chromium`), run `python smoke.py` from this directory.
It checks two seeded seven-day runs, daily records, and exported JSON in Chromium.

To recover this snapshot in a new folder, run
`git clone --branch v1.50 --depth 1 https://github.com/Kirid420/Colony.git Colony-recovery`.
