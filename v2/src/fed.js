/* The Federal Reserve. Every text is [English, 中文]. */
D.now = [
[["Target range","联邦基金利率目标"],["4.00–4.25%","4.00–4.25%"],["Raised 0.25 point on 9 Dec 2026, vote 12–0","2026年12月9日加息25个基点，12比0"]],
[["Chair","主席"],["Kevin Warsh","凯文·沃什"],["Since May 2026","2026年5月起"]],
[["Balance sheet","资产负债表"],["$6.74 trillion","6.74万亿美元"],["As of 2 Dec 2026","截至2026年12月2日"]],
[["Next meeting","下次会议"],["26–27 Jan 2027","2027年1月26–27日"],["Dates are tentative","日期为暂定"]]
];
D.why = [
[["The problem","问题"],["Before 1914 the US had no lender of last resort. Cash could not expand in a crisis, so panics returned every decade or so: 1873, 1893, 1907.","1914年前美国没有最后贷款人，危机时现金无法扩张，大约每十来年就来一次恐慌：1873、1893、1907。"]],
[["1908–1912: study","1908–1912 研究"],["After 1907, Congress forms the National Monetary Commission under Senator Aldrich. Bankers draft a plan at Jekyll Island in 1910.","1907年后国会成立由奥尔德里奇领导的国家货币委员会；1910年银行家在杰基尔岛起草方案。"]],
[["1913: the compromise","1913 妥协"],["Wilson's answer mixes public and private: a government Board in Washington plus twelve Reserve Banks owned on paper by member banks, spread around the country so that Wall Street would not control it alone.","威尔逊的方案公私混合：华盛顿设政府委员会，全国分设12家联储银行(名义上由会员银行持股)，避免华尔街独控。"]],
[["1935: the modern shape","1935 现代架构"],["The Banking Act creates today's Board of Governors and FOMC, and takes the Treasury Secretary off the board.","《1935年银行法》确立今天的理事会与FOMC，财政部长不再担任委员。"]],
[["1951: independence","1951 独立"],["The Treasury-Fed Accord ends the wartime duty to keep government borrowing cheap.","财政部—美联储协议结束战时压低国债利率的义务。"]],
[["1977: two goals","1977 双重使命"],["Congress tells the Fed to seek maximum employment and stable prices (the law also names moderate long-term rates). A 2% inflation target is announced in 2012.","国会要求美联储追求充分就业与物价稳定(法律条文还提到适度的长期利率)。2012年公布2%通胀目标。"]]
];
/* structure chart: name, note, children */
D.fedtree = [["Congress","国会"],["Writes the law and sets the goals; the chair testifies twice a year.","立法并设定目标；主席每年两次赴国会作证。"],[
 [["Appointment","理事任命"],["The President nominates governors and the Senate confirms them.","总统提名理事，参议院确认。"],[
  [["Board of Governors (7)","联储理事会(7人)"],["14-year staggered terms. Chair and vice chairs serve 4-year terms. Washington, DC.","任期14年、错开轮换；主席与副主席任期4年。设在华盛顿。"],[
   [["FOMC (12 votes)","联邦公开市场委员会(12票)"],["7 governors + New York Fed president + 4 of the other 11 presidents in rotation. Sets the policy rate and the balance sheet. Meets 8 times a year.","7位理事＋纽约联储行长＋其余11位行长中轮值4位。决定政策利率和资产负债表，每年开8次会。"],[]]
  ]]
 ]],
 [["12 Federal Reserve Banks","12家地区联储银行"],["Each has a president chosen by its own directors, with Board approval. They supervise banks, run payments and report on local economies.","行长由各行董事会选任、经理事会批准。负责监管银行、运营支付、汇报地区经济。"],[
  [["Member banks","会员银行"],["Must buy stock in their Reserve Bank. The stock pays a limited dividend and gives no control like ordinary shares.","须认购所在区联储股份；股息有限，不像普通股那样拥有控制权。"],[]]
 ]]
]];
D.districts = ["1 Boston 波士顿","2 New York 纽约","3 Philadelphia 费城","4 Cleveland 克利夫兰","5 Richmond 里士满","6 Atlanta 亚特兰大","7 Chicago 芝加哥","8 St. Louis 圣路易斯","9 Minneapolis 明尼阿波利斯","10 Kansas City 堪萨斯城","11 Dallas 达拉斯","12 San Francisco 旧金山"];
/* name, what it is, how it works */
D.tools = [
[["Policy rate target","政策利率目标"],["The headline number: a range for the overnight rate banks charge each other (federal funds).","头条数字：银行间隔夜拆借(联邦基金)利率区间。"]],
[["Interest on reserves (IORB)","准备金利率(IORB)"],["What the Fed pays banks for money left with it. Banks will not lend much below it, so it is the main lever today.","美联储付给银行存放资金的利息。银行不愿以明显更低的利率外借，是当前主要抓手。"]],
[["Overnight reverse repo (ON RRP)","隔夜逆回购(ON RRP)"],["Money funds can park cash at the Fed. It puts a floor under short rates.","货币基金可把现金停放在美联储，为短期利率托底。"]],
[["Standing repo facility","常备回购便利(SRF)"],["Since 2021, banks and dealers can borrow cash against Treasuries. It caps rate spikes.","2021年起，可用国债抵押借现金，防止利率突然飙升。"]],
[["Discount window","贴现窗口"],["Direct loans to banks. Banks dislike using it because it can look like weakness.","直接向银行放贷。银行怕被视为虚弱而不愿用。"]],
[["Open market operations","公开市场操作"],["Buying and selling securities to manage the amount of reserves.","买卖证券调节准备金数量。"]],
[["Reserve requirements","法定准备金"],["The share of deposits banks must keep. Set to zero in March 2020.","银行须留存的存款比例，2020年3月降为零。"]],
[["QE and QT","量化宽松与缩表"],["QE: buy long bonds to push down long rates. QT: let them mature without replacing, so the balance sheet shrinks.","QE：买长期债券压低长端利率。QT：到期不续买，资产负债表缩小。"]],
[["Forward guidance","前瞻指引"],["Telling markets where rates are likely to go. Chair Warsh has largely rejected it.","事先告诉市场利率可能走向。主席沃什基本否定这种做法。"]],
[["Emergency lending, Section 13(3)","紧急贷款(第13(3)条)"],["Lending beyond banks in unusual times, used in 2008 and 2020. Since 2010 it needs the Treasury Secretary's approval.","非常时期向银行以外放贷，2008和2020年用过。2010年后须财政部长批准。"]],
[["Dollar swap lines","美元互换额度"],["Lending dollars to other central banks so a global dollar shortage does not spread.","向其他央行提供美元，避免全球美元荒蔓延。"]]
];
/* transmission steps */
D.chain = [
[["FOMC raises the rate","FOMC加息"],["IORB and ON RRP move with it the same week.","IORB与ON RRP同周上调。"]],
[["Short rates follow","短期利率跟随"],["Money markets, bill yields and prime rate rise.","货币市场、短债收益率、最优惠利率上升。"]],
[["Borrowing and asset prices","借贷与资产价格"],["Mortgages, company debt and share valuations adjust, often before the Fed acts, on expectations.","房贷、企业债、股票估值调整，常在美联储行动前就按预期反应。"]],
[["Dollar and the world","美元与全球"],["A higher US rate tends to lift the dollar and squeeze dollar borrowers abroad, including in Asia.","美国利率走高通常推升美元，挤压境外(包括亚洲)的美元借款人。"]],
[["Spending, jobs, prices","支出、就业、物价"],["Demand cools and inflation eases, usually with a lag of many months to two years.","需求降温、通胀回落，通常滞后几个月到两年。"]]
];
/* chair: n, name, zh, years, under, what, key */
D.chairs = [
[1,"Charles S. Hamlin","哈姆林","1914–1916","Wilson",["First governor of the Board (the title was changed to chair in 1935).","理事会首任“总裁”(1935年起改称主席)。"]],
[2,"W. P. G. Harding","哈丁","1916–1922","Wilson, Harding",["Financed the First World War, then raised rates sharply before the 1920–21 slump.","为一战融资，随后大幅加息，接着1920–21年衰退。"]],
[3,"Daniel Crissinger","克里辛格","1923–1927","Harding, Coolidge",["Boom years; the New York Fed's Benjamin Strong held the real influence.","繁荣年代；实权在纽约联储行长斯特朗。"]],
[4,"Roy A. Young","杨","1927–1930","Coolidge, Hoover",["Warned against stock speculation before the 1929 crash.","1929年崩盘前警告股市投机。"]],
[5,"Eugene Meyer","迈耶","1930–1933","Hoover",["The Depression's worst years. Later bought The Washington Post.","大萧条最惨的几年。后来买下《华盛顿邮报》。"]],
[6,"Eugene R. Black","布莱克","1933–1934","Roosevelt",["Bank holiday and reopening.","处理银行休假与复业。"]],
[7,"Marriner S. Eccles","埃克尔斯","1934–1948","Roosevelt, Truman",["Architect of the 1935 reforms; held rates low through the war.","1935年改革设计者；战时维持低利率。"],1],
[8,"Thomas B. McCabe","麦凯布","1948–1951","Truman",["Fought the Treasury for independence, leading to the 1951 Accord.","与财政部争独立，促成1951年协议。"]],
[9,"William McC. Martin","马丁","1951–1970","Truman → Nixon",["Longest serving. Said the Fed's job is to take away the punch bowl just as the party warms up.","任期最长。名言：美联储要在派对正热时把酒碗撤走。"],1],
[10,"Arthur F. Burns","伯恩斯","1970–1978","Nixon, Ford, Carter",["Under political pressure, inflation took hold.","受政治压力，通胀扎根。"],1],
[11,"G. William Miller","米勒","1978–1979","Carter",["Short, weak term; then moved to the Treasury.","任期短而软弱，后转任财政部长。"]],
[12,"Paul A. Volcker","沃尔克","1979–1987","Carter, Reagan",["Broke double-digit inflation at the cost of a deep recession.","以深度衰退为代价打掉两位数通胀。"],1],
[13,"Alan Greenspan","格林斯潘","1987–2006","Reagan → Bush",["Long boom, 1987 and 2001 rescues; criticised later for low rates and light regulation before 2008.","长期繁荣，1987与2001年托市；事后被批低利率和监管宽松埋下2008隐患。"],1],
[14,"Ben S. Bernanke","伯南克","2006–2014","Bush, Obama",["Depression scholar who used zero rates and QE in 2008. Nobel economics prize 2022.","研究大萧条的学者，2008年动用零利率与QE。2022年获诺贝尔经济学奖。"],1],
[15,"Janet L. Yellen","耶伦","2014–2018","Obama, Trump",["First woman in the chair. Began slow rate rises and QT; later Treasury Secretary.","首位女主席。开始缓慢加息和缩表；后任财政部长。"],1],
[16,"Jerome H. Powell","鲍威尔","2018–2026","Trump, Biden, Trump",["Pandemic rescue, then the 2022–23 inflation fight. Defended the Fed's independence under heavy pressure; stays on as governor.","疫情救市，随后2022–23年抗通胀；顶住重压捍卫独立；卸任后留任理事。"],1],
[17,"Kevin Warsh","沃什","2026–","Trump",["Former governor (2006–11). Raised rates twice in 2026, wants less guidance and a smaller balance sheet.","曾任理事(2006–11)。2026年两次加息，主张少给指引、缩小资产负债表。"],1]
];
/* cycle: when, from, to, why */
D.cycles = [
["1972–74","3.5","13",["Oil shock inflation","石油通胀"]],
["1979–81","10","20",["Volcker","沃尔克打通胀"]],
["1983–84","8.5","11.5",["Head off a rebound in inflation","防通胀反弹"]],
["1988–89","6.5","9.75",["Overheating","经济过热"]],
["1990–92","8","3",["Recession, savings-and-loan crisis","衰退与储贷危机"]],
["1994–95","3","6",["Surprise tightening; bond rout","突然紧缩，债市重挫"]],
["1999–2000","4.75","6.5",["Tech boom","科技热潮"]],
["2001–03","6.5","1",["Dot-com bust, 9/11","科网破裂、9·11"]],
["2004–06","1","5.25",["17 quarter-point rises","连续17次加25基点"]],
["2007–08","5.25","0–0.25",["Financial crisis","金融危机"]],
["2015–18","0–0.25","2.25–2.50",["Slow return to normal","缓慢正常化"]],
["2019","2.25–2.50","1.50–1.75",["Trade war insurance cuts","贸易战预防式降息"]],
["2020","1.50–1.75","0–0.25",["Pandemic","疫情"]],
["2022–23","0–0.25","5.25–5.50",["40-year-high inflation","40年最高通胀"]],
["2024–25","5.25–5.50","3.50–3.75",["Cooling inflation, softer jobs","通胀降温、就业转弱"]],
["2026","3.50–3.75","4.00–4.25",["Inflation back up, oil shock","通胀回升、油价冲击"]]
];
/* annual averages, approximate: 1955..2026 */
D.ffr=[1.8,2.7,3.1,1.6,3.3,3.2,2.0,2.7,3.2,3.5,4.1,5.1,4.2,5.7,8.2,7.2,4.7,4.4,8.7,10.5,5.8,5.0,5.5,7.9,11.2,13.4,16.4,12.2,9.1,10.2,8.1,6.8,6.7,7.6,9.2,8.1,5.7,3.5,3.0,4.2,5.8,5.3,5.5,5.4,5.0,6.2,3.9,1.7,1.1,1.4,3.2,5.0,5.0,1.9,0.2,0.2,0.1,0.1,0.1,0.1,0.1,0.4,1.0,1.8,2.2,0.4,0.1,1.7,5.0,5.1,4.2,3.7];
D.cpi=[-0.4,1.5,3.3,2.8,0.7,1.7,1.0,1.0,1.3,1.3,1.6,2.9,3.1,4.2,5.5,5.7,4.4,3.2,6.2,11.0,9.1,5.8,6.5,7.6,11.3,13.5,10.3,6.2,3.2,4.3,3.6,1.9,3.6,4.1,4.8,5.4,4.2,3.0,3.0,2.6,2.8,3.0,2.3,1.6,2.2,3.4,2.8,1.6,2.3,2.7,3.4,3.2,2.8,3.8,-0.4,1.6,3.2,2.1,1.5,1.6,0.1,1.3,2.1,2.4,1.8,1.2,4.7,8.0,4.1,2.9,2.7];
/* year, $ trillion, approximate year-end */
D.bs=[["2007",0.89],["2008",2.24],["2009",2.23],["2010",2.42],["2011",2.93],["2012",2.91],["2013",4.03],["2014",4.50],["2015",4.49],["2016",4.45],["2017",4.45],["2018",4.08],["2019",4.17],["2020",7.36],["2021",8.76],["2022",8.55],["2023",7.71],["2024",6.89],["2025",6.6],["2026*",6.74]];
D.qe = [
["2008–10",["QE1","QE1"],["About $1.75 trillion of mortgage securities, agency debt and Treasuries.","约1.75万亿美元的房贷证券、机构债和国债。"]],
["2010–11",["QE2","QE2"],["$600 billion of Treasuries.","6000亿美元国债。"]],
["2011–12",["Operation Twist","扭转操作"],["Sell short bonds, buy long ones; no growth in size.","卖短买长，规模不变。"]],
["2012–14",["QE3","QE3"],["Open-ended buying, up to $85 billion a month, then tapered.","不设终点，每月最多850亿美元，后逐步缩减。"]],
["2017–19",["QT1","第一次缩表"],["Stopped after money-market strain; repo rates spiked in September 2019.","因货币市场吃紧而停止；2019年9月回购利率飙升。"]],
["2020–22",["Pandemic QE","疫情QE"],["Balance sheet roughly doubles to about $9 trillion.","资产负债表约翻倍至近9万亿美元。"]],
["2022–25",["QT2","第二次缩表"],["Run-off from June 2022 to 1 December 2025.","2022年6月开始，2025年12月1日停止。"]],
["Dec 2025 →",["Bill purchases","购买短期国库券"],["Buys Treasury bills to keep bank reserves 'ample'. The Fed does not present this as QE.","买短期国库券以维持“充足”准备金。美联储不把它视为QE。"]]
];
/* balance sheet explained: side, items */
D.sheet = [
[["Assets (what it owns), $ trillion","资产(持有什么)，万亿美元"],[[["Treasury securities","美国国债"],4.59],[["Mortgage securities","房贷证券(MBS)"],1.87],[["Everything else","其他"],0.28]]],
[["Key liability","主要负债"],[[["Bank reserves (weekly average)","银行准备金(周均)"],2.91]]]
];
D.meeting = [
[["Before","会前"],["Staff forecasts and the Beige Book (reports from all 12 districts). A quiet period: officials stop commenting.","职员预测与《褐皮书》(12区经济见闻)。进入静默期，官员停止发言。"]],
[["Day 1–2","会议两天"],["Economic review, then policy debate and a vote.","先评估经济，再讨论政策并表决。"]],
[["2 pm Washington","华盛顿下午2点"],["Statement released. Markets move on single changed words. This is 2 am or 3 am the next day in Malaysia.","发布声明，市场对一字之差都会反应。对应马来西亚次日凌晨2点或3点。"]],
[["2:30 pm","下午2:30"],["The chair's press conference.","主席记者会。"]],
[["Quarterly","每季度"],["Projections (SEP) with the 'dot plot' of each official's rate view, in March, June, September and December (in 2027: the fourth is November).","经济预测(SEP)与显示各官员利率看法的“点阵图”，通常3、6、9、12月(2027年第四次在11月)。"]],
[["3 weeks later","三周后"],["Minutes are published. Full transcripts after about five years.","公布会议纪要；完整记录约五年后公开。"]]
];
D.fomc27 = [["26–27 Jan",0],["16–17 Mar",1],["27–28 Apr",0],["8–9 Jun",1],["27–28 Jul",0],["14–15 Sep",1],["26–27 Oct",0],["16–17 Nov",1]];
D.indep = [
["1965",["President Johnson confronts Martin at his Texas ranch after a rate rise.","约翰逊总统因加息在德州农场当面施压马丁。"]],
["1972",["Nixon presses Burns for easy money before the election.","尼克松在大选前向伯恩斯施压要宽松。"]],
["1979–82",["Volcker holds firm; Reagan mostly does not interfere in public.","沃尔克顶住压力；里根总体不公开干预。"]],
["2018–19",["Trump attacks Powell publicly for raising rates.","特朗普公开抨击鲍威尔加息。"]],
["2025–26",["Pressure to cut; an attempt to fire Governor Lisa Cook; a Justice Department probe of Powell, ended April 2026.","施压降息；试图解雇理事库克；司法部调查鲍威尔，2026年4月结束。"]],
["29 Jun 2026",["Supreme Court, 5–4: Cook stays while her lawsuit continues; the President may try again with notice and a hearing.","最高法院5比4：诉讼期间库克留任；总统经正当程序后仍可再尝试。"]]
];
D.debate = [
[["For the Fed as it is","支持现行制度的观点"],["Elected governments are tempted to print before elections; an independent central bank keeps inflation lower and can act in hours in a panic.","民选政府容易在选前放水；独立央行能压低通胀，恐慌时数小时内即可行动。"]],
[["Common criticisms","常见批评"],["Unelected officials with great power; rescues that reward risk-taking; QE lifting asset prices more for the rich; slow to see inflation in 2021. Some want a rule-based or gold-backed system, or closer democratic control.","非民选官员权力过大；救市纵容冒险；QE推高资产价格使富人受益更多；2021年误判通胀。有人主张按规则操作、金本位或更强的民主监督。"]]
];
