# 金融全史 Finance History

A phone app in 中文 and English: finance from ancient lending to 2026, with a deep guide to the US Federal Reserve. Study material, not investment advice.

手机可安装的中英双语金融史，重点讲解美联储。仅供学习，不构成投资建议。

18 tabs: overview, timeline, periods, Fed chairs, the Fed, events, crises, stories, maps, relationship graph, people, laws and institutions, system and glossary, ahead, China and Malaysia, videos, charts, sources.

- App files are at the root (GitHub Pages: deploy from branch `main`, folder `/`).
- Content is in `src/txt/` (one line per entry) plus `src/history.js`, `fed.js`, `system.js`. After editing, run `node src/build.js`.
- To refresh the market series, clone github.com/datasets/{cpi-us,s-and-p-500,gold-prices} into one folder and run `node src/build.js <that folder>`.
