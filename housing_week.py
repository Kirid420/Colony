"""Replay a week of adaptive housing decisions. Write one CSV row per dawn."""
import argparse
import csv
import json
import shutil
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread

from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--climate", choices=["standard", "mountain", "desert"], default="mountain")
parser.add_argument("seeds", type=int, nargs="*", default=[4242, 8127, 13337])
args = parser.parse_args()
writer = csv.writer(sys.stdout, lineterminator="\n")
writer.writerow(["seed", "climate", "day", "population", "unhoused", "barracksBeds",
                 "annexesPlanned", "bedShortfall", "woodBudget", "inaccessibleLots", "blockedAnnexes", "frontage", "foodDays", "treasury", "housingChoice"])


def record(seed, r):
    a = r["audit"]
    writer.writerow([seed, r["climate"], r["day"], r["population"], r["unhoused"],
                     r["barracksBeds"], r["annexesPlanned"], a["bedShortfall"],
                     a.get("shelterBudget", {}).get("wood"),
                     json.dumps(a.get("inaccessibleLots", [])), json.dumps(a.get("blockedAnnexes", [])),
                     json.dumps(a.get("frontage")), r["foodDays"], r["treasury"], json.dumps(a.get("housingChoice"))])


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
        for seed in args.seeds:
            page = browser.new_page()
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(f"http://127.0.0.1:{server.server_port}/index.html?seed={seed}&climate={args.climate}")
            initial = page.evaluate("""()=>{
              labFast=labAutoManagement=true;labDevelop();
              return {origin:eco.labShelters[0]?.origin,frontage:eco.labDevelopment.frontage};
            }""")
            print(seed, args.climate, json.dumps(initial), file=sys.stderr)
            for day in range(2, 9):
                row = page.evaluate("""()=>{
                  const d=dayCount;
                  while(dayCount===d)step(.05);
                  return {...labRows.at(-1),audit:eco.labDevelopment};
                }""")
                assert not errors, errors
                assert row["day"] == row["audit"]["day"] == day and row["climate"] == args.climate
                record(seed, row)
                if not row["population"]:
                    break
            page.close()
        browser.close()
    server.shutdown()
