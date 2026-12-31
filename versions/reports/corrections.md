# Correction report (V1.0 to V2.0 and later), 31 December 2026

V1.0 is left unchanged; these are fixed only in the newer versions.

## Audit findings
| ID | Severity | Finding | Status | Action |
|---|---|---|---|---|
| A01 | high | The "S&P 500 1871-2026" chart presented pre-1957 reconstructed data as the S&P 500. | fixed | Series split and labelled: Cowles reconstruction, S&P composite, S&P 500 (C004-C006). |
| A02 | high | Charts claimed to use the last value of each year; equity values were monthly averages, fed funds and gold were annual averages. | fixed | Each series now states its aggregation; fed funds replaced with the FRED annual table. |
| A03 | high | The "210 people and officials" count added three lists and counted the same people more than once. | fixed | Canonical people with stable IDs and separate appointment records. |
| A04 | high | Claims had no individual verification or source attribution. | partial | Claim register added; only listed claims are marked verified or cross-checked; all else shows Pending. |
| A05 | medium | The "about +7%" 2026 remark did not reconcile with 6,853.03 and 7,405.98. | fixed | Those are a December average and a single day; the official price change to 30 Dec 2026 is 7.10% (C007, C008). |
| A06 | medium | The 1997 Asian crisis event discussed Malaysia without the Malaysia tag. | fixed | Every event now carries country codes assigned by rule and checked by test. |
| A07 | medium | The page used the device year although the data is static. | fixed | A fixed coverage date (DATAMETA.coverage) drives periods, tenures and charts. |
| A08 | medium | 2026 market performance came from a single newsletter. | partial | S&P figure replaced by sourced closes; other newsletter figures marked Pending verification. |
| A09 | medium | Superlatives lacked geographic, chronological or definitional qualifications. | fixed | Reworded (see correction log); remaining "first office-holder" statements are literal. |
| A10 | medium | The dark green chart line was hard to see in dark mode. | fixed | Chart colours come from theme variables; contrast checked by test. |
| A11 | low | Very narrow era blocks wrapped Chinese text badly. | fixed | Era list with fixed minimum width. |
| A12 | low | Some bilingual displays showed Chinese-only primary labels and values. | fixed | Values and labels print both languages in bilingual mode. |
| A13 | medium | The V1 service worker returned index.html for any failed request, including scripts and data. | fixed | HTML fallback only for page navigations (V1 itself left unchanged). |
| A14 | low | V1 deletes every cache whose name starts with "finance-" on this origin. | mitigated | Newer versions use different cache prefixes; V1 left unchanged. |
| A15 | medium | Wikipedia and YouTube search links stood in place of evidence. | fixed | Kept only as further reading; evidence is listed separately under Sources. |
| A16 | low | Bank Negara governors had years only. | fixed | Exact dates taken from Bank Negara's list (C032). |
| A17 | low | Casual wording such as "放水" in technical text. | fixed | Replaced with precise terms. |
| A18 | medium | Most historical entries, life dates and Treasury terms are still unchecked. | open | Editorial backlog. |
| A19 | low | Data and media licences need checking before commercial use. | open | Licence register added; gold series before 1960 and press-quoted figures need review. |

## Wording changes (82)
| Before | After |
|---|---|
| 危机与大放水 | 危机与量化宽松 |
| First coins | Early coins |
| 疫情大放水 | 疫情时期超宽松政策 |
| 最早的铸币 | 早期铸币 |
| 汉代五铢钱成为历史上寿命最长的货币之一。 | 汉代五铢钱成为中国历史上沿用最久的钱币类型之一。 |
| The Han wuzhu coin becomes one of the longest-lived currencies in history. | The Han wuzhu coin becomes one of the longest-used coin types in Chinese history. |
| 是最早的“最后贷款人”做法之一 | 常被视为“最后贷款人”做法的早期例子 |
| 这是最早的政府纸币。 | 一般认为这是世界上最早的政府纸币。 |
| It is the first government-issued paper money. | It is widely regarded as the first government-issued paper money. |
| 世界上仍在营业的最古老银行。 | 常被称为现存仍在营业的最古老银行（1472年起）。 |
| Siena opens what is now the oldest operating bank. | Siena opens what is often called the oldest bank still operating. |
| 第一只公开交易的股票 | 早期公开交易的股票 |
| First traded shares | Early publicly traded shares |
| 发行欧洲最早的银行券 | 发行欧洲最早的一批银行券 |
| Issues Europe's first banknotes, | Issues what are usually called Europe's first banknotes, |
| The oldest central bank still working. | Usually cited as the oldest central bank still operating. |
| 最早的股市专著。 | 一般认为是最早的股市专著。 |
| the first stock market book. | often called the first book about a stock market. |
| 美国第一家特许银行。 | 美国首家获邦联国会特许的银行。 |
| The first chartered US bank. | The first bank chartered by the US Congress of the Confederation. |
| 中国人自办的第一家现代银行。 | 一般认为是中国人自办的第一家现代银行。 |
| The first modern bank run by Chinese. | Usually regarded as the first modern bank run by Chinese. |
| 摩根组建首个十亿美元公司。 | 摩根组建常被称为首家资本超过十亿美元的公司。 |
| Morgan forms the first billion-dollar company. | Morgan forms what is often called the first billion-dollar corporation. |
| 第一只开放式基金 | 美国早期开放式基金 |
| First open-end fund | An early US open-end fund |
| 史上最高通胀 | 有记录以来最严重的恶性通胀（按月计） |
| The worst on record; | The highest monthly inflation on record; |
| 第一家对冲基金 | 一般认为的首家对冲基金 |
| First hedge fund | What is usually called the first hedge fund |
| 最早的通用签账卡。 | 早期的通用签账卡。 |
| The first general charge card. | An early general-purpose charge card. |
| 首笔欧洲美元债券在伦敦发行。 | 一般认为的首笔欧洲债券在伦敦上市。 |
| The first Eurodollar bond in London. | What is usually called the first Eurobond, in London. |
| 首台ATM | 早期自动取款机 |
| First cash machine | An early cash machine |
| 首个电子报价股市。 | 美国首个电子报价股票市场。 |
| The first electronic quotation market. | The first US electronic stock quotation market. |
| 首只散户指数基金 | 美国首只面向散户的指数基金 |
| First retail index fund | First US index mutual fund for small investors |
| 首宗货币互换 | 标志性的货币互换 |
| First big currency swap | A landmark currency swap |
| 首家伊斯兰银行开业。 | 马来西亚首家伊斯兰银行开业。 |
| 首个银行资本充足率国际规则。 | 巴塞尔委员会首个银行资本充足率国际标准。 |
| First international rules on how much capital banks must hold. | The Basel Committee's first international capital standard for banks. |
| 首只ETF | 早期ETF |
| First ETF | An early ETF |
| 英国百年来首次大型挤兑。 | 英国一百多年来首次大型银行挤兑。 |
| 40年来最快加息 | 1980年代初以来最快的美国加息 |
| Fastest hikes in 40 years | Fastest US rate rises since the early 1980s |
| 任期最长。 | 任期最长的联储主席。 |
| The longest serving chair, | The longest-serving Fed chair to date, |
| 首位女主席 | 美联储首位女性主席 |
| The first woman chair; | The first woman to chair the Federal Reserve; |
| 现存最老的央行。 | 一般认为是现存最古老的央行。 |
| The oldest central bank still running. | Usually cited as the oldest central bank still operating. |
| 最早交易公司股票。 | 早期交易公司股票的交易所。 |
| First to trade company shares. | An early venue for trading company shares. |
| 西雅那牧山银行 | 锡耶纳牧山银行 |
| 现存最老银行。 | 常被称为现存最古老的银行。 |
| The oldest bank still open. | Often called the oldest bank still operating. |
| 美国资产最大的银行。 | 按总资产计美国最大的银行（2020年代）。 |
| The largest US bank by assets. | The largest US bank by total assets (2020s). |
| 马来西亚最大银行。 | 按总资产计马来西亚最大的银行之一。 |
| Malaysia's largest bank. | One of Malaysia's largest banks by assets. |
| 资产规模全球最大。 | 按总资产计长期居全球银行首位。 |
| The world's largest by assets. | Long ranked the world's largest bank by assets. |
| 全球最大资产管理公司。 | 按管理资产计全球最大的资产管理公司之一。 |
| The largest asset manager. | Among the largest asset managers by assets managed. |
| 首只散户指数基金募资 | 美国首只面向散户的指数基金募资 |
| Longest serving.  | The longest-serving Fed chair to date.  |
| First woman in the chair. | First woman to chair the Federal Reserve. |
| 40年最高通胀 | 约40年来美国最高通胀 |
| 第一次缩表 | 危机后首次缩表 |
| 选前放水 | 选举前放松货币 |
| The largest market by daily volume. | Usually measured as the largest financial market by daily turnover. |
| 日成交最大的市场 | 通常认为是日成交额最大的金融市场 |
| Among the first coins, about 600 BC. | Among the earliest known coins, about 600 BC. |
| Jiaozi, the first paper money. | Jiaozi, usually regarded as the first government paper money. |
| 交子，最早的纸币。 | 交子，一般认为是最早的政府纸币。 |
| First share market, 1602. | An early share market, trading Dutch East India Company shares from 1602. |
| 1602年最早的股票市场。 | 1602年起交易东印度公司股票的早期股市。 |
