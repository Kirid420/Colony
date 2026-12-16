"""Exercise both Lab modes and validate downloaded reports in Chromium."""
import json
import shutil
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    for seed, adaptive in [(4242, False), (1234, True)]:
        page = browser.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(f"http://127.0.0.1:{server.server_port}/index.html?seed={seed}")
        def click(label):
            page.get_by_role("button", name=label, exact=True).click()
        click("Lab")
        dialog = page.locator("dialog[open]")
        start = json.loads(dialog.locator("pre").inner_text())["current"]["day"]
        if adaptive:
            dialog.get_by_role("checkbox").check()
        click("Fast run 7 days")
        page.get_by_role("button", name="Export JSON").wait_for(timeout=120000)
        with page.expect_download() as download:
            click("Export JSON")
        report = json.loads(download.value.path().read_text())
        days = [row["day"] for row in report["records"]]
        assert days == list(range(start, start + 8)), days
        assert report["seed"] == seed and report["current"]["day"] == start + 7
        assert report["target"] is None and not errors, errors
        print(seed, adaptive, days)
        page.close()
    browser.close()
