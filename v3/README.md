# Finance History 360 · 金融全史 360 (V3.0)

An independent copy of V2.5, packaged as a complete product. Nothing is sold: no payments or accounts. V1.0 (the repository root) is not changed by anything in this folder.

## What V3.0 adds to V2.5
- New home page, product, demo, plans, privacy, disclaimer, methodology, corrections, licence, changelog and support pages.
- Technology and investment history, knowledge network with typed links, 9:16 presentation mode with PNG export.
- Four learning levels, assessments, completion records, revision cards, notes, tap-to-explain terms.

## What V2.5 added to V2.0
- Interactive charts (Apache ECharts, `lib/`), with drawdown, rebasing, inflation adjustment, recession shading, event markers, CSV export.
- Financial Time Machine, 14 calculators and simulators (`calc.js`, tested in `tests/calc.test.js`, report in `CALC-TEST-REPORT.md`).
- Crisis lab (1997 and 2008 long reads with per-paragraph sources, comparison), central bank lab, Malaysia module, learning paths, quiz and flashcards.
- Yield curve month-ends since 1990 (US Treasury via datasets/us-treasury-yield-curve).

## What V2.0 changed from V1.0
- Five destinations (Home, History, System, Markets, Library) with a fixed bottom bar on phones and a sidebar on wide screens; all 18 V1 pages kept.
- Series rebuilt with a definition, aggregation, source and licence each (`data-series.js`); the pre-1957 stock index is labelled as a reconstruction.
- Claim register with status badges, audit register (`audit-register.json`), correction log and methods page.
- People counted once, with appointment records.
- Shareable links to entries (`#view/type:id`), back/forward, bookmarks, recently viewed, settings, backup export/import, offline notice.
- Own storage prefix `fhv3:`, cache prefix `fhv3-`, service-worker scope `./`, manifest.

## Rebuild
    python3 -I src/series.py <folder with dataset clones>   # writes data-series.js
    node src/build.js                                        # writes data.js, sw.js, audit-register.json

Dataset clones: github.com/datasets/{us-treasury-yield-curve,s-and-p-500,gold-prices,cpi-us,exchange-rates,oil-prices,gdp,inflation,bond-yields-us-10y,gdp-us}.
Content lives in `src/txt/*.txt`; claims and sources in `src/txt/claims.txt` and `src/txt/sources.txt`.
Change `coverage` in `series.py` when the data is refreshed. There are no API keys and nothing is real time.

## Deploy and roll back
The folder is static: GitHub Pages serves it at `/v3/`. To remove it, delete this folder; the root app is unaffected.

## Known limitations
- Most historical entries, life dates and terms are still unchecked (marked Pending verification).
- The content targets in the brief (600+ events and so on) are not met; no filler was added.
- On a phone that installed V1.0, Android may not offer a separate install for this folder, because V1.0's scope covers it.
- Not tried on a real phone. Tested in headless Chromium only.

## Licences
See the Data licences table in the app (Trust page). Gold before 1960 and figures quoted from press reports need review before commercial use.

## Editorial backlog
1. Verify the remaining events, life dates, Treasury terms and Malaysia timeline items.
2. Add daily or licensed market data for Malaysia (KLCI) and Japan.
3. Source the technology history and central bank comparison.
4. Confirm licences for the world outline and pre-1960 gold before commercial use.
5. Bahasa Malaysia translation.
