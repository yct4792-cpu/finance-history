/* Markets, institutions, people, map, what comes next. Every text is [English, 中文]. */
D.jobs = [
[["Move money","支付"],["Pay across distance: coins, notes, cards, instant transfers.","跨地域付款：钱币、纸钞、刷卡、即时转账。"]],
[["Move money across time","跨期配置"],["Saving and borrowing. The price is the interest rate.","储蓄与借贷，价格就是利率。"]],
[["Share risk","分担风险"],["Insurance, shares, derivatives.","保险、股票、衍生品。"]],
[["Set prices","定价"],["Markets turn many opinions into one price.","市场把众多判断汇成一个价格。"]],
[["Allocate capital","配置资本"],["Money flows to some projects and not others. Crises often start when this goes wrong.","资金流向哪些项目。配置出错常是危机起点。"]]
];
/* financial system tree: name, note, children */
D.ustree = [["US financial system","美国金融体系"],["Who watches whom.","谁监管谁。"],[
 [["Federal Reserve","美联储"],["Money, big bank holding companies, payments.","货币政策、大型银行控股公司、支付系统。"],[]],
 [["Treasury","财政部"],["Borrows, taxes, issues debt; chairs the stability council (FSOC).","举债、征税、发国债；主持金融稳定监督委员会(FSOC)。"],[[["OCC","货币监理署"],["National banks.","全国性银行。"],[]]]],
 [["FDIC","联邦存款保险公司"],["Insures deposits up to $250,000 per depositor, per bank, per ownership category; winds up failed banks.","每人每家银行每类账户承保25万美元；处置倒闭银行。"],[]],
 [["SEC","证券交易委员会"],["Shares, bonds, funds, exchanges.","股票、债券、基金、交易所。"],[]],
 [["CFTC","商品期货交易委员会"],["Futures and swaps.","期货与掉期。"],[]],
 [["CFPB","消费者金融保护局"],["Consumer lending rules.","消费信贷规则。"],[]],
 [["States","各州"],["State banks and all insurers.","州立银行和全部保险公司。"],[]]
]];
/* house of Morgan */
D.morgan = [["J. S. Morgan & Co (London)","J.S.摩根(伦敦)"],["Junius Morgan's merchant bank.","朱尼厄斯·摩根的商人银行。"],[
 [["J. P. Morgan & Co (New York)","J.P.摩根公司(纽约)"],["His son's bank finances railways and US Steel, and leads the 1907 rescue.","其子的银行为铁路和美国钢铁融资，主导1907年救市。"],[
  [["Morgan Stanley (1935)","摩根士丹利(1935)"],["Splits off because Glass-Steagall forbids doing both kinds of banking.","因《格拉斯-斯蒂格尔法》禁止混业而分出。"],[]],
  [["JPMorgan Chase (2000)","摩根大通(2000)"],["J. P. Morgan merges with Chase Manhattan.","与大通曼哈顿合并。"],[]]
 ]]
]];
/* name, what, size/risk note */
D.markets = [
[["Money market","货币市场"],["Loans of under a year: bills, repo, commercial paper. The plumbing where crises show first.","一年内的资金：国库券、回购、商业票据。金融“水管”，危机最先在这里显现。"]],
[["Bond market","债券市场"],["Governments and firms borrow. The US 10-year yield is the world's reference price. Price falls when yield rises.","政府与企业借钱。美国10年期收益率是全球定价基准。收益率上升、债价下跌。"]],
[["Stock market","股票市场"],["Ownership shares; returns from profits and what people will pay for them.","公司所有权份额；回报来自盈利和市场愿付的价格。"]],
[["Foreign exchange","外汇市场"],["The largest market by daily volume. The dollar is on one side of most trades.","日成交最大的市场，多数交易一边是美元。"]],
[["Derivatives","衍生品"],["Futures, options, swaps: contracts based on another price. They hedge risk and can multiply it.","期货、期权、掉期：价格派生自其他资产。可对冲风险，也能放大风险。"]],
[["Commodities","大宗商品"],["Oil, metals, grain. Gold is also a reserve asset for central banks.","石油、金属、粮食。黄金同时是央行储备资产。"]],
[["Private credit and private equity","私募信贷与私募股权"],["Lending and ownership outside public markets; fast-growing and hard to see into.","公开市场以外的放贷与持股；增长快、透明度低。"]],
[["Crypto and stablecoins","加密资产与稳定币"],["Tokens on shared ledgers. Stablecoins aim to hold $1 and are now covered by a US law.","链上代币。稳定币力求锚定1美元，美国已立法监管。"]]
];
D.players = [
[["Commercial banks","商业银行"],["Take deposits, lend, create most money in daily use.","吸收存款、放贷，日常使用的大部分货币由此创造。"]],
[["Investment banks","投资银行"],["Sell new shares and bonds, advise on mergers, trade.","承销股债、并购顾问、交易。"]],
[["Insurers and pension funds","保险与养老金"],["Very long-term money.","超长期资金。"]],
[["Asset managers","资产管理公司"],["Run funds and ETFs, for example BlackRock and Vanguard.","管理基金与ETF，如贝莱德、先锋。"]],
[["Hedge funds","对冲基金"],["Flexible, often borrowed strategies for wealthy and institutional clients.","面向富人和机构，策略灵活、常用杠杆。"]],
[["Exchanges and clearing houses","交易所与清算所"],["Match trades and guarantee them.","撮合交易并担保交收。"]]
];
D.world = [
[["IMF","国际货币基金组织"],["Lends to countries in payments trouble, with conditions.","向国际收支困难国家有条件贷款。"]],
[["World Bank","世界银行"],["Development finance.","发展融资。"]],
[["BIS, Basel","国际清算银行(巴塞尔)"],["The central banks' bank; hosts the Basel capital rules.","“央行的央行”，巴塞尔资本规则所在地。"]],
[["FSB","金融稳定理事会"],["Coordinates rules after 2008.","2008年后协调全球监管。"]]
];
/* central bank, rate, note */
D.cbs = [
[["US Federal Reserve","美联储"],"4.00–4.25%",["Raised 9 Dec","12月9日加息"]],
[["European Central Bank","欧洲央行"],"2.75%",["Raised 17 Dec","12月17日加息"]],
[["Bank of England","英格兰银行"],"4.00%",["Held 17 Dec","12月17日不变"]],
[["Bank of Japan","日本银行"],"1.50%",["Raised 18 Dec","12月18日加息"]],
[["People's Bank of China (1-year LPR)","中国人民银行(1年期LPR)"],"3.00%",["December 2026","2026年12月"]],
[["Bank Negara Malaysia","马来西亚国家银行"],"2.75%",["Held 5 Nov","11月5日不变"]]
];
D.my = [
["1959",["Bank Negara Malaysia opens.","马来西亚国家银行成立。"]],
["1967",["Malaysia issues its own currency, today's ringgit.","发行本国货币，即今天的令吉。"]],
["1973",["Currency union with Singapore and Brunei ends; the stock exchange splits from Singapore's.","与新加坡、文莱的货币互换安排终止；股票交易所与新加坡分家。"]],
["1983",["Islamic Banking Act; Bank Islam opens. Malaysia becomes a world centre for Islamic finance and sukuk.","《伊斯兰银行法》、Bank Islam开业。马来西亚成为全球伊斯兰金融与sukuk中心。"]],
["1997–98",["Asian crisis: peg at RM3.80 per dollar and capital controls.","亚洲金融危机：1美元钉住3.80令吉并实行资本管制。"]],
["2005",["The peg ends in July.","7月取消固定汇率。"]],
["2015–",["The 1MDB scandal leads to court cases in several countries.","1MDB丑闻引发多国诉讼。"]]
];
/* name, zh, years, what */
D.people = [
["Adam Smith","亚当·斯密","1723–1790",["Explained markets, money and banking in The Wealth of Nations.","《国富论》系统解释市场、货币与银行。"]],
["Alexander Hamilton","汉密尔顿","c.1755–1804",["Built US public credit and the first national bank.","奠定美国国家信用和第一家国家银行。"]],
["Mayer A. Rothschild","罗斯柴尔德","1744–1812",["Founded a family banking network across five European cities.","建立横跨欧洲五城的家族银行网络。"]],
["Walter Bagehot","白芝浩","1826–1877",["The rule for a lender of last resort.","提出最后贷款人原则。"]],
["J. P. Morgan","J.P.摩根","1837–1913",["The private banker who acted as a central bank.","以私人银行家身份充当“央行”。"]],
["Irving Fisher","费雪","1867–1947",["Interest and inflation theory; debt-deflation.","利率与通胀理论、债务通缩。"]],
["John M. Keynes","凯恩斯","1883–1946",["Governments should spend when demand collapses; helped design Bretton Woods.","需求崩溃时政府应扩大支出；参与设计布雷顿森林体系。"]],
["Benjamin Graham","格雷厄姆","1894–1976",["Value investing and the 'margin of safety'.","价值投资与“安全边际”。"]],
["Hyman Minsky","明斯基","1919–1996",["Calm breeds risk-taking until it snaps: the 'Minsky moment'.","稳定会滋生冒险直到崩断，即“明斯基时刻”。"]],
["Milton Friedman","弗里德曼","1912–2006",["Inflation is a monetary thing; blamed the Fed for the Depression's depth.","通胀是货币现象；认为美联储加深了大萧条。"]],
["John C. Bogle","博格尔","1929–2019",["Made low-cost index investing ordinary.","让低成本指数投资走入寻常百姓家。"]],
["George Soros","索罗斯","b.1930",["His fund bet against the pound in 1992 and Britain left the European exchange mechanism.","1992年做空英镑，英国退出欧洲汇率机制。"]],
["Warren Buffett","巴菲特","b.1930",["Long-term ownership through Berkshire Hathaway.","通过伯克希尔长期持股。"]],
["Mario Draghi","德拉吉","b.1947",["'Whatever it takes' saved the euro in 2012.","2012年“不惜一切代价”稳住欧元。"]],
["Zhou Xiaochuan","周小川","b.1948",["Led China's central bank 2002–2018 through reform of banks and the renminbi.","2002–2018任中国央行行长，推动银行与人民币改革。"]],
["Zeti Akhtar Aziz","洁蒂","b.1947",["Bank Negara governor 2000–2016; built up Islamic finance.","2000–2016任马来西亚央行总裁，推动伊斯兰金融。"]],
["Satoshi Nakamoto","中本聪","unknown",["Pseudonymous designer of Bitcoin.","比特币的匿名设计者。"]]
];
/* name, lat, lon, note */
D.hubs = [
[["Sardis (Lydia)","萨迪斯(吕底亚)"],38.5,28.0,["Among the first coins, about 600 BC.","约公元前600年，最早铸币地之一。"]],
[["Chengdu","成都"],30.7,104.1,["Jiaozi, the first paper money.","交子，最早的纸币。"]],
[["Florence and Venice","佛罗伦萨与威尼斯"],44.5,11.8,["Medieval banking, bills of exchange, public debt.","中世纪银行、汇票与公债。"]],
[["Amsterdam","阿姆斯特丹"],52.4,4.9,["First share market, 1602.","1602年最早的股票市场。"]],
[["London","伦敦"],51.5,-0.1,["Bank of England, gold standard, today's FX centre.","英格兰银行、金本位、当今外汇中心。"]],
[["New York","纽约"],40.7,-74.0,["Wall Street and the New York Fed.","华尔街与纽约联储。"]],
[["Washington","华盛顿"],38.9,-77.0,["Fed Board, Treasury, IMF, World Bank.","联储理事会、财政部、IMF、世界银行。"]],
[["Frankfurt","法兰克福"],50.1,8.7,["European Central Bank.","欧洲央行。"]],
[["Basel and Zurich","巴塞尔与苏黎世"],47.5,7.6,["BIS; private banking.","国际清算银行、私人银行。"]],
[["Tokyo","东京"],35.7,139.7,["Bank of Japan; 1980s bubble.","日本银行；1980年代泡沫。"]],
[["Shanghai","上海"],31.2,121.5,["China's main stock and bond market.","中国主要股债市场。"]],
[["Hong Kong","香港"],22.3,114.2,["Gateway between China and world capital.","连接中国与国际资本的门户。"]],
[["Singapore","新加坡"],1.3,103.8,["Asian wealth and FX centre.","亚洲财富管理与外汇中心。"]],
[["Kuala Lumpur","吉隆坡"],3.1,101.7,["Bursa Malaysia, Islamic finance.","马来西亚交易所、伊斯兰金融。"]]
];
D.terms = [
[["Interest","利率"],["The price of using money for a time.","使用资金一段时间的价格。"]],
[["Inflation","通胀"],["A general rise in prices, so each ringgit or dollar buys less.","物价普遍上涨，钱的购买力下降。"]],
[["Real rate","实际利率"],["Interest rate minus expected inflation.","名义利率减预期通胀。"]],
[["Yield curve","收益率曲线"],["Yields from short to long. When short is above long ('inverted'), US recessions have often followed, though not always.","从短期到长期的收益率。短高于长(倒挂)后美国常出现衰退，但并非必然。"]],
[["Liquidity","流动性"],["How easily something turns into cash without a big price drop.","不大幅折价就能变现的难易。"]],
[["Leverage","杠杆"],["Using borrowed money; it magnifies gains and losses.","借钱投资，盈亏同时放大。"]],
[["Bank run","挤兑"],["Depositors all withdraw at once.","储户同时提款。"]],
[["Moral hazard","道德风险"],["Expecting rescue leads to taking more risk.","预期会被救，于是更敢冒险。"]],
[["Fiat money","信用货币"],["Money backed by law and trust, not metal.","靠法律与信任、而非金属支撑的货币。"]],
[["Lender of last resort","最后贷款人"],["The one who lends when nobody else will.","别人都不敢借时出手放贷者。"]]
];
/* Ahead */
D.dates = [
["18 Jan 2027",["The US stablecoin law (GENIUS Act) is due to take effect by this date.","美国稳定币法GENIUS最迟于此日生效。"]],
["26–27 Jan 2027",["Next Fed meeting. Traders saw about a two-in-three chance of another rise (CME FedWatch, early December; odds change daily).","美联储下次会议。12月初CME数据显示再加息概率约三分之二(每天变动)。"]],
["2027",["Warsh expects changes to how the Fed communicates, possibly to the dot plot, after task-force reports.","沃什预计2027年改革沟通方式，点阵图可能调整，待工作组报告。"]],
["16–17 Mar 2027",["Fed meeting with new projections.","美联储会议并发布新预测。"]]
];
D.sep = [["Fed funds rate, end of year","年末政策利率","4.6%"],["Inflation (PCE)","通胀(PCE)","2.4%"],["Core inflation","核心PCE","2.7%"],["Unemployment","失业率","4.2%"],["GDP growth","GDP增长","2.5%"]];
D.scen = [
[["Inflation cools, growth holds","通胀降温、增长稳住"],["Oil stays lower and productivity (including AI) rises. Rates peak in 2027 and ease later.","油价回落、生产率(含AI)提升，利率2027年见顶后回落。"],["Watch: core PCE, wages, oil.","观察：核心PCE、工资、油价。"]],
[["Inflation sticks","通胀顽固"],["More hikes; long yields stay high; pressure on debtors, property and expensive shares.","继续加息、长端利率高企，债务人、地产与高估值股票承压。"],["Watch: inflation expectations, 10-year yield, political pressure on the Fed.","观察：通胀预期、10年期收益率、政治对美联储的压力。"]],
[["A credit accident","信用事故"],["Borrow-heavy corners (AI build-out, private credit, commercial property) crack; the Fed lends and may cut fast.","高杠杆领域(AI基建、私募信贷、商业地产)出事，美联储放贷并可能快速降息。"],["Watch: credit spreads, fund withdrawals, bank funding stress.","观察：信用利差、基金赎回、银行融资压力。"]]
];
D.themes = [
[["US public debt","美国公共债务"],["Gross debt was about $41 trillion in December 2026. Higher rates make interest a bigger part of the budget.","2026年12月美国联邦债务总额约41万亿美元，利率走高使利息支出占比上升。"]],
[["AI and borrowed money","AI与借钱扩张"],["The AI build-out is increasingly paid for with debt; the BIS has warned about borrowing outside banks.","AI基建越来越靠举债，国际清算银行提醒过银行体系外借贷风险。"]],
[["Stablecoins, tokens, central bank digital money","稳定币、代币化、央行数字货币"],["Payments and securities are moving onto new rails; China runs the e-CNY, the US has chosen a private stablecoin route.","支付与证券正在换“轨道”；中国推数字人民币，美国走私营稳定币路线。"]],
[["The dollar's role","美元地位"],["Still dominant. Central banks have been buying gold; a quick replacement for the dollar is not visible.","仍居主导。各国央行在增持黄金；短期内看不到美元的替代者。"]],
[["Who controls central banks","央行由谁掌控"],["The fights of 2025–26 may shape how independent the Fed stays.","2025–26年的交锋可能决定美联储能保持多少独立性。"]]
];
D.market26 = [["S&P 500","标普500","about +7%","约+7%"],["Gold","黄金","record above $5,000 in January, then down about 15% on the year","1月破5000美元创纪录，全年约跌15%"],["Bitcoin","比特币","about −47%","约−47%"],["US 10-year yield","美国10年期收益率","about 4.2% to 5.0%","约4.2%升至5.0%"],["Brent oil","布伦特原油","up about 48%; near $115 at the peak","全年约涨48%，高点约115美元"]];
D.sources = [
["Federal Reserve: FOMC statement, 9 Dec 2026","https://www.federalreserve.gov/newsevents/pressreleases/monetary20261209a.htm"],
["Federal Reserve: meeting calendar","https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"],
["J.P. Morgan: December 2026 meeting and projections","https://www.chase.com/personal/investments/learning-and-insights/article/december-2026-federal-reserve-raises-rates-25-basis-points"],
["Quartz: the Fed's 2026 timeline","https://qz.com/fed-two-hikes-in-2026-timeline"],
["Wikipedia: Kevin Warsh","https://en.wikipedia.org/wiki/Kevin_Warsh"],
["Boston Globe: Supreme Court ruling, 29 Jun 2026","https://www.bostonglobe.com/2026/06/29/nation/supreme-court-expands-trumps-power-fire-officials-blocks-fed-governor-dismissal/"],
["Balance sheet summary of the Fed's H.4.1","https://jorgai.com/blog/fed-balance-sheet-december-10-2026"],
["Kitco/Reuters: the dot plot review","https://www.kitco.com/news/off-the-wire/2026-12-21/fate-feds-rate-projection-chart-uncertain-warsh-retools-public"],
["Central bank decisions, December 2026","https://agents.datacensus.org/stats/central-banks/december-2026/"],
["Bank Negara Malaysia statement, 5 Nov 2026","https://www.bnm.gov.my/-/monetary-policy-statement-05112026"],
["The Cantillon Letter: 2026 markets","https://thecantillonletter.substack.com/p/rates-risk-and-a-more-dangerous-world"]
];
