"""Exercise both Lab modes and validate downloaded reports in Chromium."""
import json
import sys
import shutil
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    # Use --quick for the original two-policy check.
    cases = [(4242, False), (1234, True)] if "--quick" in sys.argv else [(4242, True), (8127, True), (13337, True)]
    for seed, adaptive in cases:
        page = browser.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.add_init_script("localStorage.setItem('colony_auto', 'sentinel')")
        page.goto(f"http://127.0.0.1:{server.server_port}/index.html?seed={seed}")
        def click(label):
            page.get_by_role("button", name=label, exact=True).click()
        click("Lab")
        dialog = page.locator("dialog[open]")
        start = json.loads(dialog.locator("pre").inner_text())["current"]["day"]
        if adaptive:
            dialog.get_by_role("checkbox", name="Adaptive development", exact=False).check()
        click("Fast run 7 days")
        page.get_by_role("button", name="Export JSON").wait_for(timeout=120000)
        with page.expect_download() as download:
            click("Export JSON")
        report = json.loads(download.value.path().read_text())
        days = [row["day"] for row in report["records"]]
        assert days == list(range(start, start + 8)), days
        assert report["seed"] == seed and report["current"]["day"] == start + 7
        assert report["target"] is None and not errors, errors
        assert page.evaluate("localStorage.getItem('colony_auto')") == "sentinel"
        assert report["adaptive"] == adaptive
        for row in report["records"]:
            assert 0 <= row["barracksResidents"] <= row["population"]
            assert 0 <= row["barracksBeds"] <= row["beds"]
        print("Unhoused", [row["unhoused"] for row in report["records"]])
        print(seed, adaptive, days, {k:report["records"][-1][k] for k in ("population","foodDays","unhoused","treasury","barracksBeds","barracksResidents","annexesPlanned","storageRelocatedUnits")})
        page.close()
    browser.close()
