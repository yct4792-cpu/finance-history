// Editorial layer (V2.0): qualified superlatives, terminology, countries, canonical people and appointments, claims, audit register.
const fs = require('fs'), path = require('path');
const rows = n => fs.readFileSync(path.join(__dirname, 'txt', n + '.txt'), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|'));

const REWORD = [
 ['First coins', 'Early coins'], ['最早的铸币', '早期铸币'],
 ['The Han wuzhu coin becomes one of the longest-lived currencies in history.', 'The Han wuzhu coin becomes one of the longest-used coin types in Chinese history.'], ['汉代五铢钱成为历史上寿命最长的货币之一。', '汉代五铢钱成为中国历史上沿用最久的钱币类型之一。'],
 ['是最早的“最后贷款人”做法之一', '常被视为“最后贷款人”做法的早期例子'],
 ['It is the first government-issued paper money.', 'It is widely regarded as the first government-issued paper money.'], ['这是最早的政府纸币。', '一般认为这是世界上最早的政府纸币。'],
 ['First traded shares', 'Early publicly traded shares'], ['第一只公开交易的股票', '早期公开交易的股票'],
 ['The oldest central bank still working.', 'Usually cited as the oldest central bank still operating.'],
 ['First retail index fund', 'First US index mutual fund for small investors'], ['首只散户指数基金募资', '美国首只面向散户的指数基金募资'], ['首只散户指数基金', '美国首只面向散户的指数基金'],
 ['First international rules on how much capital banks must hold.', "The Basel Committee's first international capital standard for banks."], ['首个银行资本充足率国际规则。', '巴塞尔委员会首个银行资本充足率国际标准。'],
 ['Fastest hikes in 40 years', 'Fastest US rate rises since the early 1980s'], ['40年来最快加息', '1980年代初以来最快的美国加息'], ['40年最高通胀', '约40年来美国最高通胀'], ['第一次缩表', '危机后首次缩表'],
 ['首位女主席', '美联储首位女性主席'], ['First woman in the chair.', 'First woman to chair the Federal Reserve.'], ['The first woman chair;', 'The first woman to chair the Federal Reserve;'],
 ['任期最长。', '任期最长的联储主席。'], ['Longest serving. ', 'The longest-serving Fed chair to date. '], ['The longest serving chair,', 'The longest-serving Fed chair to date,'],
 ['The largest market by daily volume.', 'Usually measured as the largest financial market by daily turnover.'], ['日成交最大的市场', '通常认为是日成交额最大的金融市场'],
 ['First share market, 1602.', 'An early share market, trading Dutch East India Company shares from 1602.'], ['1602年最早的股票市场。', '1602年起交易东印度公司股票的早期股市。'],
 ['Jiaozi, the first paper money.', 'Jiaozi, usually regarded as the first government paper money.'], ['交子，最早的纸币。', '交子，一般认为是最早的政府纸币。'],
 ['世界上仍在营业的最古老银行。', '常被称为现存仍在营业的最古老银行（1472年起）。'], ['Siena opens what is now the oldest operating bank.', 'Siena opens what is often called the oldest bank still operating.'], ['现存最老银行。', '常被称为现存最古老的银行。'], ['The oldest bank still open.', 'Often called the oldest bank still operating.'],
 ['发行欧洲最早的银行券', '发行欧洲最早的一批银行券'], ["Issues Europe's first banknotes,", "Issues what are usually called Europe's first banknotes,"],
 ['最早的股市专著。', '一般认为是最早的股市专著。'], ['the first stock market book.', 'often called the first book about a stock market.'],
 ['美国第一家特许银行。', '美国首家获邦联国会特许的银行。'], ['The first chartered US bank.', 'The first bank chartered by the US Congress of the Confederation.'],
 ['中国人自办的第一家现代银行。', '一般认为是中国人自办的第一家现代银行。'], ['The first modern bank run by Chinese.', 'Usually regarded as the first modern bank run by Chinese.'],
 ['摩根组建首个十亿美元公司。', '摩根组建常被称为首家资本超过十亿美元的公司。'], ['Morgan forms the first billion-dollar company.', 'Morgan forms what is often called the first billion-dollar corporation.'],
 ['第一只开放式基金', '美国早期开放式基金'], ['First open-end fund', 'An early US open-end fund'],
 ['史上最高通胀', '有记录以来最严重的恶性通胀（按月计）'], ['The worst on record;', 'The highest monthly inflation on record;'],
 ['第一家对冲基金', '一般认为的首家对冲基金'], ['First hedge fund', 'What is usually called the first hedge fund'],
 ['最早的通用签账卡。', '早期的通用签账卡。'], ['The first general charge card.', 'An early general-purpose charge card.'],
 ['首笔欧洲美元债券在伦敦发行。', '一般认为的首笔欧洲债券在伦敦上市。'], ['The first Eurodollar bond in London.', 'What is usually called the first Eurobond, in London.'],
 ['首台ATM', '早期自动取款机'], ['First cash machine', 'An early cash machine'],
 ['首个电子报价股市。', '美国首个电子报价股票市场。'], ['The first electronic quotation market.', 'The first US electronic stock quotation market.'],
 ['首宗货币互换', '标志性的货币互换'], ['First big currency swap', 'A landmark currency swap'],
 ['首家伊斯兰银行开业。', '马来西亚首家伊斯兰银行开业。'],
 ['首只ETF', '早期ETF'], ['First ETF', 'An early ETF'], ['美国首只ETF', '美国首只上市ETF'],
 ['英国百年来首次大型挤兑。', '英国一百多年来首次大型银行挤兑。'],
 ['现存最老的央行。', '一般认为是现存最古老的央行。'], ['The oldest central bank still running.', 'Usually cited as the oldest central bank still operating.'],
 ['最早交易公司股票。', '早期交易公司股票的交易所。'], ['First to trade company shares.', 'An early venue for trading company shares.'],
 ['美国资产最大的银行。', '按总资产计美国最大的银行（2020年代）。'], ['The largest US bank by assets.', 'The largest US bank by total assets (2020s).'],
 ['马来西亚最大银行。', '按总资产计马来西亚最大的银行之一。'], ["Malaysia's largest bank.", "One of Malaysia's largest banks by assets."],
 ['资产规模全球最大。', '按总资产计长期居全球银行首位。'], ["The world's largest by assets.", "Long ranked the world's largest bank by assets."],
 ['全球最大资产管理公司。', '按管理资产计全球最大的资产管理公司之一。'], ['The largest asset manager.', 'Among the largest asset managers by assets managed.'],
 ['Among the first coins, about 600 BC.', 'Among the earliest known coins, about 600 BC.'],
 // professional terms in place of casual ones
 ['危机与大放水', '危机与量化宽松'], ['疫情大放水', '疫情时期超宽松政策'], ['选前放水', '选举前放松货币'], ['大放水', '大规模宽松'],
 ['西雅那牧山银行', '锡耶纳牧山银行'], ['拉菲德/', '']];

const COUNTRY = {US: /美国|联储|纽约|华尔街|华盛顿|United States|\bUS\b|\bFed\b|Wall Street|\bDow\b|Nasdaq|汉密尔顿/,
 CN: /中国|秦|汉代|汉武|汉五铢|唐代|宋|元代|明代|大明|清代|晚清|大清|上海|深圳|人民币|法币|金圆券|交子|钱庄|鸦片|恒大|China|Chinese|王莽|商代|西周|开元|庚子|废两改元|一条鞭|咸丰|余额宝/,
 MY: /马来|吉隆坡|林吉特|国行|马六甲|槟城|Malaysia|Malaya|Kuala|ringgit|1MDB|Danaharta/,
 GB: /英国|英格兰|伦敦|英镑|Britain|British|England|London|Sterling/, JP: /日本|日元|东京|日银|Japan|Nikkei/, DE: /德国|德意志|德美|Germany|German\b|Deutsche/,
 FR: /法国|France|French|密西西比|法兰西/, NL: /荷兰|阿姆斯特丹|郁金香|Dutch|Amsterdam/, IT: /意大利|威尼斯|佛罗伦萨|热那亚|锡耶纳|美第奇|Venice|Florence|Genoa|Venetian|Florentine/,
 ROME: /罗马(?!尼)|戴克里先|君士坦丁|尼禄|Roman|Rome/, ES: /西班牙|Spain/, PT: /葡萄牙|Portug/, EU: /欧元|欧债|欧盟|欧洲|Europe|\beuro\b/, MX: /墨西哥|Mexico|Tequila/, RU: /俄罗斯|俄储备|Russia/, AR: /阿根廷|Argentin/, LATAM: /拉美|Latin Americ/,
 IN: /印度|India/, SG: /新加坡|Singapore/, HK: /香港|港元|汇丰|Hong Kong/, LYDIA: /吕底亚|克洛伊索斯|Lydia|Croesus/, MESO: /两河|巴比伦|苏美尔|汉谟拉比|神庙|Mesopotam|Babylon|Sumer|Hammurabi/, PERSIA: /波斯|大流克|伊利汗|Persia/, GR: /雅典|希腊|Athen|Greece/,
 BE: /安特卫普|布鲁日|Antwerp/, SE: /瑞典|斯德哥尔摩|Swed|Stockholm/, HU: /匈牙利|Hungar/, AT: /奥地利|Austria|Creditanstalt/, CA: /加拿大|多伦多|Canad|Toronto/, CH: /瑞士|巴塞尔|Swiss|Basel/, ISL: /伊斯兰世界|阿卜杜勒|Islamic coin|Islamic world/, BO: /波托西|Potos/};
const FORCE = [[/亚洲金融危机|Asian financial crisis|Asian Financial/i, ['TH', 'ID', 'KR', 'MY', 'HK']]];

const OFFICES = {chair: ['美联储主席', 'Federal Reserve chair'], treasury: ['美国财政部长', 'US Treasury secretary'], my: ['马来西亚国家银行总裁', 'Bank Negara Malaysia governor'], cn: ['中国人民银行行长', "People's Bank of China governor"], uk: ['英格兰银行行长', 'Bank of England governor'], eu: ['欧洲央行行长', 'ECB president'], jp: ['日本银行总裁', 'Bank of Japan governor']};
const BNM_DATES = [['1959-01-01', '1962-07-25'], ['1962-07-26', '1980-07-25'], ['1980-07-26', '1985-05-31'], ['1985-06-01', '1994-04-30'], ['1994-05-01', '1998-09-01'], ['1998-09-07', '2000-04-30'], ['2000-05-01', '2016-04-30'], ['2016-05-01', '2018-06-16'], ['2018-07-01', '2023-06-30'], ['2023-07-01', null]];
const ALIAS = {'ismail mohd ali': 'ismail mohamed ali'};
const norm = en => { let s = en.toLowerCase().replace(/\./g, '').replace(/\bjr\b/g, '').replace(/ [a-z] /g, ' ').replace(/\s+/g, ' ').trim(); return ALIAS[s] || s; };

const F = (id, sev, area, zh, en, status, fix) => ({id, severity: sev, area, zh, en, status, fix});
const FINDINGS = [
 F('A01', 'high', 'data', '“标普500 1871–2026”把1957年前的重建数据当作标普500。', 'The "S&P 500 1871-2026" chart presented pre-1957 reconstructed data as the S&P 500.', 'fixed', 'Series split and labelled: Cowles reconstruction, S&P composite, S&P 500 (C004-C006).'),
 F('A02', 'high', 'data', '图表声称取每年最后一个数值，实际股价是月均值、联邦基金利率是年均值、金价是年均值。', 'Charts claimed to use the last value of each year; equity values were monthly averages, fed funds and gold were annual averages.', 'fixed', 'Each series now states its aggregation; fed funds replaced with the FRED annual table.'),
 F('A03', 'high', 'data', '210位“人物和官员”重复计算同一人及多次任职。', 'The "210 people and officials" count added three lists and counted the same people more than once.', 'fixed', 'Canonical people with stable IDs and separate appointment records.'),
 F('A04', 'high', 'editorial', '内容没有逐条核实，也没有来源标注。', 'Claims had no individual verification or source attribution.', 'partial', 'Claim register added; only listed claims are marked verified or cross-checked; all else shows Pending.'),
 F('A05', 'medium', 'data', '“2026年标普约涨7%”与6853.03、7405.98两个数值看似矛盾。', 'The "about +7%" 2026 remark did not reconcile with 6,853.03 and 7,405.98.', 'fixed', 'Those are a December average and a single day; the official price change to 30 Dec 2026 is 7.10% (C007, C008).'),
 F('A06', 'medium', 'data', '1997亚洲金融危机条目提到马来西亚但未标记马来西亚。', 'The 1997 Asian crisis event discussed Malaysia without the Malaysia tag.', 'fixed', 'Every event now carries country codes assigned by rule and checked by test.'),
 F('A07', 'medium', 'code', '页面用设备当前年份，而数据是静态的。', 'The page used the device year although the data is static.', 'fixed', 'A fixed coverage date (DATAMETA.coverage) drives periods, tenures and charts.'),
 F('A08', 'medium', 'data', '2026年市场表现来自单一市场通讯。', '2026 market performance came from a single newsletter.', 'partial', 'S&P figure replaced by sourced closes; other newsletter figures marked Pending verification.'),
 F('A09', 'medium', 'editorial', '“最早、最大、最老”等表述缺少限定。', 'Superlatives lacked geographic, chronological or definitional qualifications.', 'fixed', 'Reworded (see correction log); remaining "first office-holder" statements are literal.'),
 F('A10', 'medium', 'design', '深色模式下深绿色图线看不清。', 'The dark green chart line was hard to see in dark mode.', 'fixed', 'Chart colours come from theme variables; contrast checked by test.'),
 F('A11', 'low', 'design', '时间色块过窄导致中文换行难看。', 'Very narrow era blocks wrapped Chinese text badly.', 'fixed', 'Era list with fixed minimum width.'),
 F('A12', 'low', 'i18n', '双语模式下部分主标签和数值只有中文。', 'Some bilingual displays showed Chinese-only primary labels and values.', 'fixed', 'Values and labels print both languages in bilingual mode.'),
 F('A13', 'medium', 'offline', 'V1服务工作线程对缺失的脚本或数据也返回index.html。', 'The V1 service worker returned index.html for any failed request, including scripts and data.', 'fixed', 'HTML fallback only for page navigations (V1 itself left unchanged).'),
 F('A14', 'low', 'offline', 'V1会删除同源下所有以finance-开头的缓存。', 'V1 deletes every cache whose name starts with "finance-" on this origin.', 'mitigated', 'Newer versions use different cache prefixes; V1 left unchanged.'),
 F('A15', 'medium', 'editorial', '维基百科和YouTube搜索链接被当作资料链接。', 'Wikipedia and YouTube search links stood in place of evidence.', 'fixed', 'Kept only as further reading; evidence is listed separately under Sources.'),
 F('A16', 'low', 'data', '国行总裁只写年份。', 'Bank Negara governors had years only.', 'fixed', "Exact dates taken from Bank Negara's list (C032)."),
 F('A17', 'low', 'i18n', '“放水”等口语化表述。', 'Casual wording such as "放水" in technical text.', 'fixed', 'Replaced with precise terms.'),
 F('A18', 'medium', 'editorial', '多数历史条目、人物生卒和财政部长任期仍未核对。', 'Most historical entries, life dates and Treasury terms are still unchecked.', 'open', 'Editorial backlog.'),
 F('A19', 'low', 'licence', '商业使用前需逐项确认数据和媒体授权。', 'Data and media licences need checking before commercial use.', 'open', 'Licence register added; gold series before 1960 and press-quoted figures need review.')];

module.exports = function editorial(DATA) {
  // 1. wording
  const log = new Map();
  const fixStr = s => { for (const [a, b] of REWORD) if (s.includes(a) && !s.includes(b)) { s = s.split(a).join(b); log.set(a, b); } return s; };
  const walk = o => { for (const k in o) { if (k === 'land') continue; const v = o[k]; if (typeof v === 'string') o[k] = fixStr(v); else if (v && typeof v === 'object') walk(v); } };
  walk(DATA);
  DATA.corrections = [...log].map(([before, after]) => ({date: '2026-12-31', before, after}));
  delete DATA.series; delete DATA.G.ffr; delete DATA.G.cpi;
  // 1b. status of the dated figures (verified = checked at the official page; pending = not checked)
  DATA.G.now.forEach((n, i) => n[3] = i === 0 ? 'verified' : 'pending');
  DATA.G.cbs.forEach(c => c[3] = /美联储|马来西亚国家银行/.test(c[0][1]) ? 'verified' : 'pending');
  DATA.G.market26 = DATA.G.market26.map(r => r[0] === 'S&P 500' ? [r[0], r[1], 'up 7.10% to 30 Dec (price only; close 7,331.44)', '截至12月30日价格上涨7.10%（收盘7,331.44，不含股息）', 'crosschecked'] : [...r.slice(0, 4), 'pending']);
  // 2. countries on every event
  for (const e of DATA.events) {
    const text = [e.zh, e.dz, e.en, e.de].join(' '), set = new Set(Object.entries(COUNTRY).filter(([, re]) => re.test(text)).map(([k]) => k));
    for (const [re, add] of FORCE) if (re.test(text)) add.forEach(c => set.add(c));
    if (e.cn) set.add('CN'); if (e.my) set.add('MY');
    e.cc = set.size ? [...set] : ['GLOBAL']; e.my = set.has('MY') ? 1 : 0; e.cn = set.has('CN') || set.has('HK') ? e.cn || set.has('CN') ? 1 : 0 : 0;
  }
  // 3. canonical people and appointments
  const persons = new Map();
  const person = (zh, en) => { const k = norm(en); if (!persons.has(k)) persons.set(k, {id: 'P-' + k.replace(/[^a-z0-9]+/g, '-'), zh: zh.replace(/[（(].*?[）)]/g, ''), en, roles: [], refs: []}); return persons.get(k); };
  const appts = [];
  DATA.people.forEach((p, i) => { person(p.zh, p.en).refs.push('m:' + i); });
  const appoint = (office, zh, en, start, end, ref) => { const p = person(zh, en); p.refs.push(ref); const a = {id: `AP-${office}-${p.id.slice(2)}-${String(start).slice(0, 4)}`, person: p.id, office, start: String(start), end: end == null ? null : String(end)}; if (appts.some(x => x.id === a.id)) a.id += '-b'; appts.push(a); p.roles.push(a.id); };
  DATA.chairs.forEach((c, i) => appoint('chair', c.zh, c.en, c.s, c.e, 'r:' + i));
  DATA.treasury.forEach((t, i) => appoint('treasury', t.zh, t.en, t.s, t.e, 't:' + i));
  let m = 0;
  DATA.governors.forEach((g, i) => { if (g.k === 'my') { [g.from, g.to] = BNM_DATES[m++]; } appoint(g.k, g.zh, g.en, g.from || g.s, g.to !== undefined ? g.to : g.e, 'v:' + i); });
  DATA.persons = [...persons.values()]; DATA.appointments = appts; DATA.offices = OFFICES;
  // 4. claims, sources, findings
  DATA.sources = Object.fromEntries(rows('sources').map(r => [r[0], {publisher: r[1], title: r[2], url: r[3], kind: r[4]}]));
  DATA.claims = rows('claims').map(r => ({id: r[0], refs: r[1].split(','), status: r[2], zh: r[3], en: r[4], sources: r[5].split(','), observed: r[6], note: r[7] || '', retrieved: '2026-12-31', verified: r[2] === 'pending' ? null : '2026-12-31', history: ['2026-12-31 created']}));
  for (const c of DATA.claims) for (const s of c.sources) if (!DATA.sources[s]) throw new Error('unknown source ' + s + ' in ' + c.id);
  DATA.findings = FINDINGS;
  return DATA;
};
