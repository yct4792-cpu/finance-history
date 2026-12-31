/* Finance history content. Every text is [English, 中文]. */
const D = {};
D.eras = [
["anc","c.3000 BC – AD 500",["Money and lending begin","货币与借贷起源"],[
["c.3000 BC",["Loans before coins","先有借贷，后有钱币"],["Temples and palaces in Mesopotamia record loans of barley and silver on clay tablets. Silver is weighed, not minted.","两河流域的神庙和王宫在泥板上记录大麦和白银借贷。白银按重量使用，还没有铸币。"]],
["c.1750 BC",["Hammurabi caps interest","汉谟拉比限定利率"],["The Babylonian code sets ceilings of about 33% on grain loans and 20% on silver, and allows relief after a failed harvest.","巴比伦法典规定粮食贷款利率上限约33%、白银约20%，歉收时可缓还。"],1],
["c.1200 BC",["Cowrie shells in China","商代贝币"],["Cowries serve as stores of value in Shang China. The character 贝 still sits inside 财, 贷 and 贵.","商代以海贝为价值储藏。今天的“财、贷、贵”里仍有“贝”字。"]],
["c.600 BC",["First coins","最早的铸币"],["Lydia, in today's Türkiye, stamps electrum coins. China casts spade and knife money in about the same centuries.","吕底亚(今土耳其)铸造琥珀金币。中国大约同一时期铸布币和刀币。"],1],
["221 BC",["One coin for China","秦半两"],["Qin makes the round coin with a square hole the standard. The shape lasts two thousand years.","秦统一币制，圆形方孔钱成为标准，这个样式沿用两千年。"]],
["118 BC",["The wuzhu coin","汉五铢"],["The Han wuzhu coin becomes one of the longest-lived currencies in history.","汉代五铢钱成为历史上寿命最长的货币之一。"]],
["AD 33",["Rome's credit crunch","罗马信贷危机"],["Forced repayment dries up lending and land prices fall. Emperor Tiberius lends 100 million sesterces interest-free: an early lender of last resort.","集中催债让放贷停摆、地价下跌。皇帝提比略拿出1亿塞斯特斯无息放贷，是最早的“最后贷款人”做法之一。"]]
]],
["med","500 – 1500",["Paper money and banks","纸币与银行"],[
["c.800",["Flying money","唐代飞钱"],["Tang merchants deposit cash in one city and collect it in another with a paper certificate.","唐代商人在一地存钱、凭券到异地取款。"]],
["c.800s",["Cheques and partnerships","支票与合伙"],["In the Islamic world, merchants use the sakk (the root of 'cheque') and profit-sharing partnerships, because charging interest is forbidden.","伊斯兰世界商人使用“sakk”(支票一词的来源)和利润分成的合伙制，因为禁止收利息。"]],
["1024",["Government paper money","官办交子"],["Song China puts Sichuan's private jiaozi notes under a state bureau. It is the first government-issued paper money.","北宋把四川民间的交子收归官办，这是最早的政府纸币。"],1],
["1262",["Tradable public debt","可买卖的国债"],["Venice merges its forced loans into one fund paying interest; the claims can be bought and sold.","威尼斯把强制公债合并成付息基金，债权可以转让买卖。"]],
["1260–1375",["Paper money, then inflation","纸钞与通胀"],["Yuan notes (1260) and Ming notes (1375) spread widely, then lose value as too many are printed.","元代中统钞(1260)和大明宝钞(1375)广泛流通，后因滥发而贬值。"]],
["1340s",["The Florentine crash","佛罗伦萨银行倒闭"],["The Bardi and Peruzzi banks fail after huge loans, including to England's king, go bad.","巴尔迪和佩鲁齐银行因巨额坏账倒闭，其中包括借给英王的钱。"]],
["1397",["The Medici Bank","美第奇银行"],["A branch network across Europe moves money with bills of exchange.","美第奇在欧洲设分行，用汇票调拨资金。"],1],
["1494",["Double-entry in print","复式记账成书"],["Luca Pacioli publishes the method Italian merchants already used. Modern accounts still work this way.","帕乔利把意大利商人的记账法写成书，现代会计仍然沿用。"]]
]],
["early","1500 – 1800",["Stock markets and central banks","股市与央行诞生"],[
["1545–1600",["New World silver","美洲白银"],["Silver from Potosí and Mexico floods Europe and China. Prices rise for a century.","波托西和墨西哥白银涌入欧洲和中国，物价上涨长达百年。"]],
["1602",["First traded shares","第一只公开交易的股票"],["The Dutch East India Company sells shares to the public, and Amsterdam trades them.","荷兰东印度公司向公众发行股份，阿姆斯特丹开始交易。"],1],
["1609",["Bank of Amsterdam","阿姆斯特丹银行"],["A public bank that lets merchants pay each other by book entry in stable money.","公营银行让商人用稳定的账面货币互相转账。"]],
["1637",["Tulip mania","郁金香狂热"],["Prices of rare bulb contracts jump and collapse. Historians now think the damage was smaller than the legend.","稀有球茎合约价格暴涨暴跌。现代史家认为实际损失远没有传说的大。"]],
["1668",["Sweden's Riksbank","瑞典央行"],["The oldest central bank still working.","现存最古老的中央银行。"]],
["1694",["Bank of England","英格兰银行"],["Founded to lend to the government for war. It becomes the model central bank.","为给政府筹战费而设，后来成为中央银行的样板。"],1],
["1720",["South Sea and Mississippi bubbles","南海泡沫与密西西比泡沫"],["In London and Paris, shares tied to government debt schemes soar and crash in the same year.","伦敦与巴黎同年出现与国债计划挂钩的股票暴涨暴跌。"],1],
["1790–91",["Hamilton's plan","汉密尔顿的财政方案"],["The new United States takes over state war debts and charters the First Bank of the United States (1791–1811).","美国联邦政府承接各州战债，并设立第一合众国银行(1791–1811)。"],1],
["1792",["Buttonwood Agreement","梧桐树协议"],["24 brokers in New York agree to trade with each other: the start of the New York Stock Exchange.","纽约24名经纪人签约互相交易，这是纽约证券交易所的起点。"]]
]],
["gold","1800 – 1913",["Gold standard and industry","金本位与工业时代"],[
["1816–21",["Britain on gold","英国确立金本位"],["The pound is fixed to gold. By the 1870s most large economies follow.","英镑与黄金挂钩，到1870年代主要经济体陆续跟进。"],1],
["1816–36",["Second Bank of the US","第二合众国银行"],["President Andrew Jackson vetoes its renewal in 1832. The US then has no central bank for almost 80 years.","总统杰克逊1832年否决续期，此后美国近80年没有中央银行。"]],
["1837–63",["Free banking","自由银行时代"],["Thousands of different banknotes circulate and bank failures are common.","市面流通数千种银行券，银行倒闭频繁。"]],
["1863–64",["National Banking Acts","国民银行法"],["A uniform national currency and federally chartered banks, created during the Civil War.","南北战争期间建立联邦注册银行和统一的国家货币。"]],
["1873",["Panic and Lombard Street","大恐慌与《伦巴第街》"],["A railway-led panic starts a long slump. Walter Bagehot writes the rule: in a panic, lend freely against good collateral at a high rate.","铁路投机引发恐慌和长期萧条。白芝浩写下规则：恐慌时凭优质抵押、以高利率、尽量放贷。"],1],
["1896",["Dow Jones index","道琼斯指数"],["Charles Dow publishes the industrial average with 12 stocks.","查尔斯·道发布最初含12只股票的工业指数。"]],
["1907",["Panic of 1907","1907年大恐慌"],["Runs on New York trust companies. J. P. Morgan organises the rescue himself. Congress decides one man should not be the central bank.","纽约信托公司遭挤兑，J.P.摩根亲自组织救援。国会认定不能靠一个人当“央行”。"],1],
["1913",["The Federal Reserve Act","联邦储备法"],["Woodrow Wilson signs it on 23 December. The twelve Reserve Banks open in November 1914.","12月23日威尔逊签署。12家联储银行1914年11月开业。"],1]
]],
["war","1914 – 1943",["War and the Great Depression","战争与大萧条"],[
["1914",["Gold standard breaks","金本位中断"],["War closes stock exchanges and countries suspend gold to print and borrow.","一战让交易所停市，各国暂停兑金以便印钞借债。"]],
["1923",["German hyperinflation","德国恶性通胀"],["Prices double every few days. A new currency ends it late in the year.","物价几天翻一倍，年底靠发行新货币结束。"],1],
["1929",["Wall Street crash","华尔街崩盘"],["Stocks collapse in October after a boom bought on borrowed money.","靠借钱买股堆起的繁荣在10月崩溃。"],1],
["1930–33",["Great Depression","大萧条"],["About 9,000 US banks fail, the money supply shrinks by about a third and unemployment nears 25%.","美国约9000家银行倒闭，货币供应萎缩约三分之一，失业率接近25%。"],1],
["1931",["Britain leaves gold","英国脱离金本位"],["Countries that leave gold early recover sooner.","较早脱离金本位的国家复苏得更快。"]],
["1933",["Roosevelt's reset","罗斯福新政金融改革"],["Bank holiday, private gold must be handed in, Glass-Steagall splits commercial and investment banking, and deposit insurance (FDIC) begins.","全国银行休假、民间黄金上缴、《格拉斯-斯蒂格尔法》分隔商业银行与投行、设立存款保险FDIC。"],1],
["1934",["SEC and gold at $35","SEC成立，金价定35美元"],["A securities regulator is set up, and gold is revalued from $20.67 to $35 an ounce.","设立证券监管机构；金价从每盎司20.67美元调到35美元。"]],
["1935",["China's fabi","中国法币改革"],["China leaves the silver standard for a government paper currency.","中国放弃银本位，改用政府发行的法币。"]]
]],
["bw","1944 – 1970",["Bretton Woods","布雷顿森林体系"],[
["1944",["Bretton Woods","布雷顿森林会议"],["Currencies are fixed to the dollar and the dollar to gold at $35. The IMF and World Bank are planned.","各国货币盯住美元，美元按35美元/盎司兑金。规划设立IMF和世界银行。"],1],
["1948–49",["China's currency collapse","金圆券崩溃"],["The gold yuan hyperinflates. The renminbi, first issued in December 1948, replaces it.","金圆券恶性通胀，1948年12月开始发行的人民币取而代之。"]],
["1951",["Treasury-Fed Accord","财政部—美联储协议"],["The Fed stops holding government borrowing costs down and regains control of policy.","美联储不再帮政府压低借债成本，重获货币政策独立。"],1],
["1950s",["Credit cards and eurodollars","信用卡与欧洲美元"],["Diners Club (1950) starts card spending. Dollars held outside the US grow into a huge offshore market.","大来卡(1950)开启刷卡消费；美国境外的美元形成庞大离岸市场。"]],
["1952",["Modern portfolio theory","现代投资组合理论"],["Harry Markowitz shows how to weigh risk against return across a whole portfolio.","马科维茨用数学说明如何在整个组合上权衡风险与收益。"]]
]],
["float","1971 – 2007",["Floating money, free markets","浮动汇率与金融自由化"],[
["1971",["Nixon ends gold conversion","尼克松关闭黄金窗口"],["On 15 August the dollar stops being convertible into gold. All major money is now fiat money.","8月15日美元停止兑换黄金，此后主要货币都是信用货币。"],1],
["1972–73",["Futures and options","金融期货与期权"],["Chicago launches currency futures and listed stock options. The Black-Scholes pricing formula appears.","芝加哥推出外汇期货和上市期权，布莱克-舒尔斯定价公式问世。"]],
["1973–79",["Oil shocks and stagflation","石油危机与滞胀"],["Oil prices jump twice; inflation and unemployment rise together.","油价两次暴涨，通胀与失业同时走高。"],1],
["1976",["First retail index fund","首只散户指数基金"],["John Bogle's Vanguard lets ordinary savers buy the whole market cheaply.","博格尔的先锋集团让普通人低成本买下整个市场。"]],
["1979–82",["Volcker breaks inflation","沃尔克打破通胀"],["The Fed lets rates rise near 20%. Recession follows, then inflation falls.","美联储让利率逼近20%，经济衰退，随后通胀回落。"],1],
["1985",["Plaza Accord","广场协议"],["Big economies push the dollar down; the yen nearly doubles.","主要国家联手让美元贬值，日元大幅升值近一倍。"]],
["1987",["Black Monday","黑色星期一"],["The Dow falls 22.6% in one day, 19 October. The Fed promises liquidity.","10月19日道指单日暴跌22.6%，美联储承诺提供流动性。"],1],
["1988",["Basel I","巴塞尔协议I"],["First international rules on how much capital banks must hold.","首个银行资本充足率国际规则。"]],
["1990",["Japan's bubble bursts","日本泡沫破裂"],["Stocks and land fall for years after the 1989 peak. Deflation and 'zombie' banks follow.","1989年见顶后股市地价多年下跌，出现通缩与“僵尸银行”。"],1],
["1997–98",["Asian financial crisis","亚洲金融危机"],["Currencies collapse from Thailand outward. Malaysia pegs the ringgit at 3.80 and imposes capital controls in September 1998.","货币危机从泰国蔓延。马来西亚1998年9月把令吉钉在3.80并实行资本管制。"],1],
["1998",["LTCM rescue","长期资本管理公司救助"],["A highly borrowed hedge fund nearly fails; the New York Fed gathers banks to take it over.","高杠杆对冲基金濒临倒闭，纽约联储召集银行接手。"]],
["1999",["Euro and deregulation","欧元诞生与放松管制"],["The euro begins. In the US, Gramm-Leach-Bliley removes much of the Glass-Steagall split.","欧元启用。美国《金融服务现代化法》大幅取消分业限制。"]],
["2000–02",["Dot-com crash and Enron","科网泡沫与安然"],["Nasdaq falls about 78% from its peak. Accounting frauds lead to the Sarbanes-Oxley Act.","纳斯达克从高点下跌约78%；会计丑闻催生《萨班斯法案》。"],1]
]],
["qe","2007 – 2021",["Crisis and easy money","危机与大放水"],[
["2007–08",["Global financial crisis","全球金融危机"],["US housing loans go bad, Bear Stearns is rescued in March 2008, Lehman fails on 15 September and AIG is bailed out the next day.","美国房贷违约，2008年3月贝尔斯登被救，9月15日雷曼倒闭，次日AIG被接管。"],1],
["2008",["Zero rates and QE","零利率与量化宽松"],["The Fed cuts to 0–0.25% and buys trillions of assets over the following years.","美联储降到0–0.25%，此后购入数万亿美元资产。"],1],
["2009",["Bitcoin","比特币"],["The first block is mined in January, from a design published under the name Satoshi Nakamoto.","1月挖出首个区块，设计者署名中本聪。"],1],
["2010",["Dodd-Frank","《多德-弗兰克法》"],["Stress tests, limits on bank trading and a consumer protection bureau.","引入压力测试、限制银行自营交易、设立消费者金融保护局。"]],
["2010–12",["Euro debt crisis","欧债危机"],["Greece and others lose market access. In 2012 Mario Draghi says the ECB will do 'whatever it takes'.","希腊等国融资断裂。2012年德拉吉承诺欧洲央行将“不惜一切代价”。"],1],
["2013",["Taper tantrum","缩减恐慌"],["A hint of slower Fed buying sends yields up and emerging currencies down.","美联储暗示减少购债，美债收益率飙升、新兴市场货币下挫。"]],
["2015",["China's market shock","中国股汇震荡"],["A-shares crash and a surprise change to the renminbi fixing shakes markets.","A股暴跌，人民币中间价机制突然调整震动全球。"]],
["2020",["Pandemic panic","新冠冲击"],["Markets seize in March. The Fed cuts to zero, buys without a set limit and opens emergency lending; the US government spends trillions.","3月市场冻结。美联储降至零、无上限购债并启动紧急信贷，政府支出数万亿美元。"],1],
["2021",["Inflation returns","通胀归来"],["Meme stocks and crypto boom while US inflation climbs. The Fed first calls it 'transitory'.","散户抱团股和加密货币狂热，美国通胀攀升，美联储起初称是“暂时的”。"]]
]],
["now","2022 – 2026",["Higher rates, new money","高利率与新货币时代"],[
["2022",["Fastest hikes in 40 years","40年来最快加息"],["US rates go from near zero to above 4% in one year. Stocks and bonds fall together; the crypto exchange FTX fails.","美国利率一年内从接近零升到4%以上，股债双杀，加密交易所FTX倒闭。"],1],
["2023",["SVB and Credit Suisse","硅谷银行与瑞信"],["Silicon Valley Bank fails in two days after a run; UBS takes over Credit Suisse.","硅谷银行两天内遭挤兑倒闭；瑞银收购瑞信。"],1],
["2024",["Bitcoin ETFs, Japan lifts off","比特币ETF，日本告别负利率"],["US spot bitcoin ETFs start in January. Japan ends negative rates in March. The Fed starts cutting in September.","1月美国现货比特币ETF上市；3月日本结束负利率；9月美联储开始降息。"]],
["2025",["Tariff shock and stablecoin law","关税冲击与稳定币立法"],["April's sweeping US tariffs shake markets. The GENIUS Act on stablecoins is signed in July. The Fed cuts three more times.","4月美国大范围加征关税震动市场；7月签署稳定币法案GENIUS；美联储再降息三次。"]],
["Jan–Feb 2026",["Gold record, tariffs struck down","金价新高，关税被裁定违法"],["Gold passes $5,000. On 20 February the Supreme Court rules the emergency-powers tariffs unlawful.","金价突破5000美元。2月20日最高法院裁定依紧急权力加征的关税违法。"]],
["28 Feb 2026",["War and oil shock","战争与油价冲击"],["The US–Israeli war with Iran begins and the Strait of Hormuz is closed. Oil, fuel and inflation jump.","美以与伊朗开战，霍尔木兹海峡被封，油价和通胀飙升。"],1],
["May 2026",["Warsh succeeds Powell","沃什接替鲍威尔"],["Kevin Warsh is confirmed 54–45 and sworn in on 22 May. Powell stays on the Board as a governor.","沃什以54比45获参议院确认，5月22日宣誓就任；鲍威尔留任理事。"],1],
["Sep–Dec 2026",["Rates go up again","重启加息"],["The Fed raises rates in September and December to 4.00–4.25%. The ECB and Bank of Japan also raise in December.","美联储9月、12月两次加息至4.00–4.25%；欧洲央行和日本央行12月也加息。"],1]
]]
];

/* title, year, text */
D.stories = [
["c.1750 BC",["A debt law older than the Bible","比《圣经》更早的债务法"],["Hammurabi's code says that if a storm destroys a debtor's crop, that year's interest is washed off the tablet. Kings in the region also cancelled debts from time to time, so farmers would not all become bond-servants.","《汉谟拉比法典》规定：如果风暴毁了欠债人的收成，当年利息可以从泥板上“洗掉”。当地君主还不时宣布免债，避免农民普遍沦为债奴。"]],
["1024",["Iron coins too heavy to carry","铁钱太重，逼出纸币"],["Sichuan used iron coins; buying a bolt of silk could take a great weight of metal. Merchants left coins with shops and traded the receipts. When some could not pay them out, the government took over, set limits and backing, and later over-issued when war needed money.","四川用铁钱，买一匹绢要背很重的铁。商人把钱存在铺户，用收据交易。后来有铺户兑付不了，官府接手，设发行限额和准备金，但战争缺钱时又超发。"]],
["1720",["Newton and the South Sea","牛顿与南海泡沫"],["Isaac Newton sold South Sea shares at a profit, bought back near the top and lost heavily. The famous line that he could calculate the motion of stars but not the madness of people is widely repeated and not reliably sourced.","牛顿先卖出南海股票获利，又在高位买回，亏损惨重。那句“能算出天体运行，算不出人的疯狂”流传很广，但出处并不可靠。"]],
["1790",["A dinner that placed the capital","一顿晚饭定下首都"],["Hamilton needed votes for the federal government to take over state debts. Over dinner with Jefferson and Madison the deal was struck: debt assumption passes, and the capital moves south to the Potomac.","汉密尔顿需要票数让联邦承接各州债务。他与杰斐逊、麦迪逊一顿晚餐达成交易：债务法案过关，首都南迁到波托马克河畔。"]],
["1907",["Locked in Morgan's library","摩根把银行家锁进书房"],["With trust companies failing, the 70-year-old J. P. Morgan gathered New York's bankers in his library, locked the doors and kept them there until they pledged money before dawn.","信托公司接连出事时，70岁的J.P.摩根把纽约银行家召进书房，锁上门，直到天亮前大家认缴资金才放人。"]],
["1910",["The secret trip to Jekyll Island","杰基尔岛密会"],["Senator Nelson Aldrich and a few bankers travelled by private rail car, using first names only, to draft a central bank plan. Their plan did not pass as written, but much of it lived on in the 1913 Act. The meeting is why conspiracy theories about the Fed started.","参议员奥尔德里奇和几位银行家乘私人车厢出行，彼此只叫名字，起草央行方案。原方案没通过，但很多内容进了1913年法案。关于美联储的阴谋论也由此而起。"]],
["1933",["A radio talk stops a bank run","一次广播止住挤兑"],["After closing every bank, Roosevelt explained on the radio how banking works and why reopened banks were safe. When they reopened, people lined up to put money back.","关闭全部银行后，罗斯福通过广播解释银行如何运作、复业银行为何安全。重开那天，人们排队把钱存回去。"]],
["6 Oct 1979",["Volcker's Saturday night","沃尔克的周六之夜"],["On a Saturday evening Paul Volcker announced the Fed would control bank reserves and let interest rates go where they must. Builders mailed him blocks of wood and farmers drove tractors to the Fed. He did not turn back.","周六晚上，沃尔克宣布改为控制银行准备金、利率任其上行。建筑商给他寄木块抗议，农民开拖拉机堵美联储，他没有退让。"]],
["20 Oct 1987",["One sentence after Black Monday","黑色星期一后的一句话"],["The morning after the crash, the new chair Alan Greenspan issued one sentence: the Fed stood ready to provide liquidity to support the economy and financial system. Markets began to steady. Investors later called the habit of rescue the 'Greenspan put'.","崩盘次日早上，新任主席格林斯潘发表一句声明：美联储准备提供流动性支持经济和金融体系。市场开始企稳。后来投资者把这种托底习惯称为“格林斯潘看跌期权”。"]],
["13–15 Sep 2008",["The Lehman weekend","雷曼周末"],["Officials and bank chiefs met at the New York Fed to find a buyer for Lehman. Bank of America bought Merrill Lynch instead, Britain's regulator would not clear Barclays in time, and Lehman filed for bankruptcy on Monday morning.","官员和银行首脑在纽约联储开会为雷曼找买家。美国银行转而收购美林，英国监管方未及时放行巴克莱，周一早上雷曼申请破产。"]],
["26 Jul 2012",["'Whatever it takes'","“不惜一切代价”"],["Draghi added: 'And believe me, it will be enough.' Bond yields in Spain and Italy began to fall before the ECB had bought a single bond under the new programme.","德拉吉接着说：“相信我，这就够了。”新计划还一张债券没买，西班牙和意大利国债收益率就开始回落。"]],
["9–10 Mar 2023",["A bank run by phone","手机上的挤兑"],["Depositors tried to pull $42 billion from Silicon Valley Bank in one day, using apps and group chats. It was closed the next morning. The Fed then lent to banks against bonds at face value.","储户用手机和群聊在一天内试图从硅谷银行提走420亿美元，次日上午银行被关闭。随后美联储按债券面值向银行放贷。"]]
];

/* year, name, cause, what happened, response, lesson */
D.crises = [
["1720",["South Sea bubble","南海泡沫"],["Debt-for-shares scheme, insider buying, loans to buy stock.","债转股计划、内部人操纵、借钱炒股。"],["Shares rise about eightfold, then give it all back.","股价上涨约八倍后全部跌回。"],["Parliament inquiry, directors' assets seized.","国会调查，没收董事资产。"],["A story with no earnings plus easy credit ends badly.","没有盈利支撑的故事加上宽松信贷，结局往往很惨。"]],
["1873",["Long Depression","1873年恐慌"],["Railway over-building on borrowed money.","靠借钱过度修铁路。"],["Jay Cooke & Co fails; the NYSE closes for ten days.","杰伊·库克公司倒闭，纽交所停市十天。"],["Little: no US central bank existed.","几乎没有应对，当时美国无央行。"],["Panics spread fast when nobody can lend.","没人能放贷时，恐慌扩散极快。"]],
["1907",["Bankers' Panic","1907年恐慌"],["A failed attempt to corner a copper stock; lightly watched trust companies.","操纵铜矿股失败，信托公司监管薄弱。"],["Runs on trusts; stocks fall by almost half from 1906.","信托公司遭挤兑，股市较1906年近乎腰斩。"],["Morgan's private rescue.","摩根私人出面救市。"],["Led directly to the Federal Reserve.","直接催生美联储。"]],
["1929–33",["Great Depression","大萧条"],["Borrowed stock buying, weak small banks, gold-standard limits.","杠杆炒股、小银行脆弱、金本位束缚。"],["Bank failures in waves; output down by more than a quarter.","银行一波波倒闭，产出下降超过四分之一。"],["Too little from the Fed at first; then New Deal, leaving gold, FDIC.","美联储起初做得太少；后有新政、脱金、存款保险。"],["A central bank must stop money from collapsing.","央行必须阻止货币崩塌。"]],
["1973–82",["Great Inflation","大通胀"],["Spending on war and welfare, oil shocks, political pressure, late tightening.","战争与福利开支、油价冲击、政治压力、紧缩太迟。"],["US inflation peaks near 14% in 1980.","美国通胀1980年接近14%。"],["Volcker's very high rates.","沃尔克的超高利率。"],["Once expectations slip, the cure is painful.","通胀预期一旦失控，代价很大。"]],
["1987",["Black Monday","黑色星期一"],["High valuations and automatic 'portfolio insurance' selling.","估值高企和自动“组合保险”抛售。"],["Dow −22.6% in a day.","道指单日跌22.6%。"],["Fed liquidity; circuit breakers added.","美联储放水，引入熔断机制。"],["Machines selling together can create a crash.","程序同时卖出就能造成股灾。"]],
["1997–98",["Asian crisis","亚洲金融危机"],["Dollar borrowing, pegged currencies, weak banks.","借美元、固定汇率、银行薄弱。"],["Baht, rupiah, won and ringgit collapse.","泰铢、印尼盾、韩元、令吉暴跌。"],["IMF loans for several; Malaysia chose a peg and capital controls.","多国接受IMF贷款；马来西亚选择钉住汇率加资本管制。"],["Short-term foreign debt is fire risk; reserves matter.","短期外债是火药桶，外汇储备很重要。"]],
["2000–02",["Dot-com crash","科网泡沫"],["Profitless internet firms priced for perfection.","不赚钱的网络公司估值过高。"],["Nasdaq −78%.","纳斯达克跌78%。"],["Fed cuts from 6.5% to 1%.","美联储从6.5%降到1%。"],["A real technology can still be overpriced.","技术是真的，价格仍可能太贵。"]],
["2007–09",["Global financial crisis","全球金融危机"],["Weak mortgages packaged into securities, high leverage, short-term funding.","次贷打包成证券、高杠杆、依赖短期融资。"],["Lehman fails; world trade drops.","雷曼倒闭，全球贸易骤降。"],["Zero rates, QE, $700B TARP, stress tests, Dodd-Frank.","零利率、QE、7000亿美元TARP、压力测试、多德-弗兰克法。"],["Hidden leverage outside banks can sink banks.","银行体系外的隐性杠杆能拖垮银行。"]],
["2010–12",["Euro debt crisis","欧债危机"],["One currency without one budget; weak public finances and banks.","统一货币却没有统一财政，政府与银行都脆弱。"],["Greece restructures its debt.","希腊债务重组。"],["Bailout funds, ECB backstop, banking union steps.","救助基金、央行兜底、推进银行联盟。"],["A central bank's promise can be worth more than money spent.","央行的承诺有时比花钱更有力。"]],
["2020",["Pandemic shock","疫情冲击"],["Sudden stop of the economy and a rush for cash.","经济骤停、全球抢现金。"],["Even US Treasuries are hard to sell for days.","连美债一度都难卖出。"],["Unlimited QE, emergency lending, dollar swap lines.","无限量QE、紧急贷款、美元互换额度。"],["Speed works, but too much support can feed inflation.","出手快有效，但给得太多会推高通胀。"]],
["2022–23",["Inflation and bank runs","通胀与银行挤兑"],["Supply shocks plus stimulus; banks holding long bonds as rates jump.","供应冲击加刺激政策；银行持长债遇急升息。"],["SVB, Signature, First Republic fail.","硅谷银行、Signature、第一共和倒闭。"],["Rates to 5.25–5.50%; new Fed lending facility.","利率升至5.25–5.50%，推出新贷款工具。"],["'Safe' bonds lose money when rates rise.","“安全”债券在加息时一样亏钱。"]]
];
