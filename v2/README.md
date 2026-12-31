# 金融全史 V2.0 Professional

An independent copy of V1.0 with corrected data, source registers and a new layout. V1.0 (the repository root) is not changed by anything in this folder.

## What changed from V1.0
- Five destinations (Home, History, System, Markets, Library) with a fixed bottom bar on phones and a sidebar on wide screens; all 18 V1 pages kept.
- Series rebuilt with a definition, aggregation, source and licence each (`data-series.js`); the pre-1957 stock index is labelled as a reconstruction.
- Claim register with status badges, audit register (`audit-register.json`), correction log and methods page.
- People counted once, with appointment records.
- Shareable links to entries (`#view/type:id`), back/forward, bookmarks, recently viewed, settings, backup export/import, offline notice.
- Own storage prefix `fhv2:`, cache prefix `fhv2-`, service-worker scope `./`, manifest.

## Rebuild
    python3 -I src/series.py <folder with dataset clones>   # writes data-series.js
    node src/build.js                                        # writes data.js, sw.js, audit-register.json

Dataset clones: github.com/datasets/{s-and-p-500,gold-prices,cpi-us,exchange-rates,oil-prices,gdp,inflation,bond-yields-us-10y,gdp-us}.
Content lives in `src/txt/*.txt`; claims and sources in `src/txt/claims.txt` and `src/txt/sources.txt`.
Change `coverage` in `series.py` when the data is refreshed. There are no API keys and nothing is real time.

## Deploy and roll back
The folder is static: GitHub Pages serves it at `/v2/`. To remove it, delete this folder; the root app is unaffected.

## Known limitations
- Most historical entries, life dates and terms are still unchecked (marked Pending verification).
- The content targets in the brief (600+ events and so on) are not met; no filler was added.
- On a phone that installed V1.0, Android may not offer a separate install for this folder, because V1.0's scope covers it.
- Not tried on a real phone. Tested in headless Chromium only.

## Licences
See the Data licences table in the app (Trust page). Gold before 1960 and figures quoted from press reports need review before commercial use.
