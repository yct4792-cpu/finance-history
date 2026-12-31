# V2.0 verification, 31 December 2026 (headless Chromium; not a real phone)

| Check | Result |
|---|---|
| Data consistency tests (`node tests/data.test.js`) | 289 passed, 0 failed |
| All 21 views render | verified, no script errors |
| 804 entry pop-ups open without undefined/NaN | verified |
| Claim references resolve | verified |
| Open, next, back, close, forward, deep link | verified |
| Bookmarks and recently viewed | verified |
| Widths 320, 375, 390, 393, 430, 768, 1024, 1366, 1920 and 844x390 landscape | no horizontal overflow on 11 pages checked |
| Bottom bar: buttons at least 44px, 68px clear at bottom right | verified |
| Own storage prefix, cache and service-worker scope beside V1 | verified |
| Offline reload; missing script does not get index.html | verified |
| Screen reader, keyboard-only pass, contrast audit, real devices | not verified |
| Wikipedia reader, YouTube, external links | not verified (network blocked in test) |
| Visual regression against V1 | not done |
