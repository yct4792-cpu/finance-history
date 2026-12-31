// 金融全史 core: data, screens, pop-ups and navigation
const G0 = DATA.G, AS_OF = window.DATAMETA.coverage, NOW = +AS_OF.slice(0, 4);   // data coverage, not the device clock
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = encodeURIComponent;
const NS = window.CONFIG.ns;   // every saved key of this version starts with this
const store = {get: k => { try { return localStorage.getItem(NS + k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(NS + k, v); } catch (e) {} }};

// ===== 语言 language: zh | both | en =====
let LANG = store.get('fin-lang') || 'both';
const isEN = () => LANG === 'en';
const P = (zh, en) => isEN() ? (en || zh) : zh;                                   // short plain text
const H = (zh, en) => LANG === 'both' && en && en !== zh ? `${esc(zh)}<span class="en-sub">${esc(en)}</span>` : esc(P(zh, en)); // block html
const S = (zh, en) => LANG === 'both' && en && en !== zh ? `${zh} · ${en}` : P(zh, en);  // one line, plain
const A = a => H(a[1], a[0]);
const STATUS = {verified: ['已核实', 'Verified'], crosschecked: ['交叉核对', 'Cross-checked'], estimated: ['估算', 'Estimated'], disputed: ['有争议', 'Disputed'], pending: ['待核实', 'Pending verification'], forecast: ['预测', 'Forecast'], correction: ['需更正', 'Correction required']};
const badge = k => `<span class="bdg bdg-${k}">${LANG === 'both' ? STATUS[k][0] + ' ' + STATUS[k][1] : STATUS[k][isEN() ? 1 : 0]}</span>`;       // the guide's [English, 中文] pairs
const AP = a => P(a[1], a[0]);
const col2 = () => isEN() ? ': ' : '：';
const fy = y => y == null ? P('今', 'now') : y < 0 ? P('前' + -y, -y + ' BC') : String(y);
const span = (s, e) => s === e ? fy(s) : fy(s) + (isEN() ? '–' : '—') + fy(e);

// ===== 数据 =====
const GRP = Object.fromEntries(DATA.groups.map(g => [g.id, g]));
const PER = DATA.periods.map((p, i) => ({...p, i}));
const PM = Object.fromEntries(PER.map(p => [p.id, p]));
const MAIN = PER.filter(p => p.g !== 'money');
const col = p => GRP[p.g].c;
const perOf = y => MAIN.filter(p => y >= p.s).pop() || MAIN[0];
const CATS = {m: ['货币', 'Money'], b: ['银行', 'Banking'], s: ['市场', 'Markets'], f: ['央行与美联储', 'Central banks'], c: ['危机', 'Crises'], r: ['监管与政策', 'Rules & policy'], t: ['创新', 'Innovation'], cn: ['中国', 'China'], my: ['马来西亚', 'Malaysia']};
const CATC = {m: '#b7791f', b: '#14532d', s: '#1d4ed8', f: '#0f766e', c: '#b91c1c', r: '#6b4c9a', t: '#c2410c', cn: '#9b1c2c', my: '#1d6fa5'};
const EV = DATA.events.map((e, i) => ({...e, i, p: perOf(e.y)}));
const evY = e => e.ys ? (isEN() ? e.ys : e.ys.replace(/^c\.\s*/, '约').replace(/(\d+)\s*BC/, '前$1').replace(/^AD /, '')) : fy(e.y);
const evIn = (a, b) => EV.filter(e => e.y >= a && e.y < b);
const ymd = s => new Date((s || AS_OF) + 'T12:00:00');
const yf = s => { const d = ymd(s); return d.getFullYear() + d.getMonth() / 12; };
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dTxt = s => { if (!s) return LANG === 'both' ? '今 now' : fy(null); if (LANG === 'both') return s; const [y, m, d] = s.split('-'); return isEN() ? `${+d} ${MON[m - 1]} ${y}` : `${y}年${+m}月${+d}日`; };

// ----- market series: every one carries its own definition, aggregation and source (data-series.js)
const SR = window.SERIES;
const asMap = a => Object.fromEntries(a);
const data = id => SR[id].data;
const CPI = asMap(data('us.cpi.dec')), CPIA = asMap(data('us.cpi.avg')), FFR = asMap(data('us.ffr.annual'));
const SPXM = asMap(data('us.equity.price')), GOLDA = asMap(data('gold.usd.avg')), GOLDM = asMap(data('gold.usd.monthly'));
const lastKey = m => Object.keys(m).sort().pop();
const atMonth = (m, date) => date ? m[date.slice(0, 7)] : m[lastKey(m)];
const chg = (x, y) => x && y ? (y / x - 1) * 100 : null;
const pct = v => v == null || isNaN(v) ? '—' : (v > 0 ? '+' : '') + v.toFixed(Math.abs(v) < 20 ? 1 : 0) + '%';

const CH = DATA.chairs.map((c, i) => {
  const s = +c.s.slice(0, 4), e = c.e ? +c.e.slice(0, 4) : NOW;
  const ys = []; for (let y = s + 1; y <= e; y++) if (CPI[y] != null) ys.push(CPI[y]);
  const goldCh = s < 1961 ? chg(GOLDA[s], GOLDA[Math.min(e, 2025)]) : chg(atMonth(GOLDM, c.s), atMonth(GOLDM, c.e));
  return {...c, i, ys: s, ye: e, sy: yf(c.s), ey: yf(c.e), years: (ymd(c.e) - ymd(c.s)) / 315576e5,
    infl: ys.length ? ys.reduce((a, b) => a + b, 0) / ys.length : (CPI[s] ?? null), sp: chg(atMonth(SPXM, c.s), atMonth(SPXM, c.e)), gold: goldCh};
});
const chC = c => ['#14532d', '#9a5b06', '#1d4ed8', '#6b4c9a', '#b91c1c', '#0f766e'][c.i % 6];
const chT = c => `${c.s.slice(0, 4)}–${c.e ? c.e.slice(0, 4) : fy(null)}`;
const durT = y => y < 1 ? S(Math.round(y * 12) + '个月', Math.round(y * 12) + ' months') : LANG === 'both' ? `${y.toFixed(1)} 年 yrs` : y.toFixed(1) + P('年', ' yrs');
const chIn = (a, b) => CH.filter(c => c.sy < b && c.ey >= a);

const PE = DATA.people.map((p, i) => ({...p, i}));
const PCAT = {r: ['政策与央行', 'Policy & central banks', '#14532d'], i: ['思想家与学者', 'Thinkers', '#6b4c9a'], b: ['银行家', 'Bankers', '#9a5b06'], m: ['投资家', 'Investors', '#1d4ed8'], t: ['先行者与科技', 'Pioneers & tech', '#c2410c']};
const lifeY = v => v === '_' ? '' : v === '?' ? '?' : fy(+v);
const life = p => p.b === '?' ? P('生卒不详', 'dates unknown') : `${lifeY(p.b)}–${p.d === '_' ? '' : lifeY(p.d)}`;
const LW = DATA.laws.map((l, i) => ({...l, i}));
const LK = {l: ['法律', 'Law', '#14532d'], c: ['判例', 'Court case', '#6b4c9a'], a: ['协定与安排', 'Accord', '#9a5b06']};
const IN = DATA.inst.map((x, i) => ({...x, i}));
const IK = {cb: ['中央银行', 'Central banks', '#14532d'], ex: ['交易所', 'Exchanges', '#1d4ed8'], reg: ['监管机构', 'Regulators', '#6b4c9a'], intl: ['国际机构', 'Global bodies', '#0f766e'], bank: ['银行与资管', 'Banks & funds', '#9a5b06']};
const CR = DATA.crises.map((c, i) => ({...c, i}));
const ST = DATA.stories.map((s, i) => ({...s, i}));
const TS = DATA.treasury.map((t, i) => ({...t, i}));
const GV = DATA.governors.map((g, i) => ({...g, i}));
const BK = {my: ['马来西亚国家银行总裁', 'Bank Negara Malaysia governors'], cn: ['中国人民银行行长', "People's Bank of China governors"], uk: ['英格兰银行行长（1920年起）', 'Bank of England governors (from 1920)'], eu: ['欧洲央行行长', 'ECB presidents'], jp: ['日本银行总裁（1998年起）', 'Bank of Japan governors (from 1998)']};
const PLC = DATA.places.map((g, i) => ({...g, i}));
const HUBS = G0.hubs;
// Federal Reserve districts by state (a split state is coloured by its larger part)
const DIST = {1: 'ME NH VT MA RI CT', 2: 'NY NJ', 3: 'PA DE', 4: 'OH', 5: 'VA MD DC WV NC SC', 6: 'GA FL AL TN LA MS', 7: 'MI IL IN IA WI', 8: 'MO AR KY', 9: 'MN MT ND SD', 10: 'KS NE OK CO WY NM', 11: 'TX', 12: 'CA OR WA ID NV UT AZ AK HI'};
const DCOL = ['#14532d', '#9a5b06', '#1d4ed8', '#6b4c9a', '#b91c1c', '#0f766e', '#c2410c', '#4d7c0f', '#0369a1', '#a16207', '#be123c', '#475569'];
const AB = {}; for (const [n, v] of Object.entries(DIST)) for (const a of v.split(' ')) AB[a] = +n;
const distName = n => { const s = G0.districts[n - 1].split(' ').slice(1); const zh = s.pop(); return [zh, s.join(' ')]; };

// ===== 链接与维基百科 =====
const wiki = (lang, q) => `https://${lang}.wikipedia.org/wiki/Special:Search?search=${enc(q)}&go=Go`;
const links = (zh, en) => { const z = zh.replace(/[（(].*?[）)]/g, ''), e = (en || '').replace(/\s*\(.*?\)/g, '');
  return `<div class="links"><button type="button" class="chip" data-wk="zh|${esc(z)}">${esc(P('页内阅读中文维基', 'Chinese Wikipedia here'))}</button>${e ? `<button type="button" class="chip" data-wk="en|${esc(e)}">${esc(P('页内阅读英文维基', 'English Wikipedia here'))}</button>` : ''}</div>
<div class="links"><a class="alt" href="${wiki('zh', z)}" target="_blank" rel="noopener">${esc(P('中文维基', 'Chinese Wikipedia'))}</a>${e ? `<a class="alt" href="${wiki('en', e)}" target="_blank" rel="noopener">${esc(P('英文维基', 'Wikipedia'))}</a>` : ''}<a class="alt" href="https://www.youtube.com/results?search_query=${enc(isEN() ? e + ' finance history' : z + ' 金融史')}" target="_blank" rel="noopener">YouTube</a><a class="alt" href="https://www.britannica.com/search?query=${enc(e || z)}" target="_blank" rel="noopener">Britannica</a></div>`; };
const WCACHE = new Map();
const wget = (lang, p) => { const k = lang + p; if (WCACHE.has(k)) return WCACHE.get(k);
  const pr = fetch(`https://${lang}.wikipedia.org${p}`, {headers: lang === 'zh' ? {'Accept-Language': 'zh-cn'} : {}}).then(r => { if (!r.ok) throw Object.assign(new Error('http'), {status: r.status}); return p.includes('/html/') ? r.text() : r.json(); });
  WCACHE.set(k, pr); pr.catch(() => WCACHE.delete(k)); return pr; };
const wtitle = t => enc(t.replace(/ /g, '_'));
const wsummary = async (lang, q) => {
  try { const s = await wget(lang, `/api/rest_v1/page/summary/${wtitle(q)}?redirect=true`); if (s && s.type !== 'disambiguation') return s; } catch (e) { if (e.status !== 404) throw e; }
  const j = await wget(lang, `/w/api.php?action=query&list=search&srsearch=${enc(q)}&srlimit=1&format=json&origin=*`);
  const t = j && j.query && j.query.search && j.query.search[0] && j.query.search[0].title; if (!t) return null;
  return wget(lang, `/api/rest_v1/page/summary/${wtitle(t)}?redirect=true`);
};
const DROP = 'script,style,link,meta,iframe,object,embed,form,input,button,noscript,.mw-editsection,.navbox,.navbox-styles,.ambox,.metadata,.noprint,.mw-empty-elt,.reflist,.mw-references-wrap,sup.mw-ref,sup.reference,.hatnote,.sistersitebox,.side-box,table.sidebar,.mw-cite-backlink';
const SKIP = /^(参考|參考|注释|註釋|脚注|腳註|外部链接|外部連結|参见|參見|延伸阅读|延伸閱讀|参考文献|參考文獻|References|Notes|External links|See also|Further reading|Bibliography|Sources|Citations|Footnotes)/i;
const cleanWiki = (html, lang) => {
  const doc = new DOMParser().parseFromString(html, 'text/html'), b = doc.body;
  b.querySelectorAll(DROP).forEach(x => x.remove());
  b.querySelectorAll('section').forEach(sc => { const h = sc.querySelector('h2'); if (h && h.parentElement === sc && SKIP.test(h.textContent.trim())) sc.remove(); });
  b.querySelectorAll('*').forEach(x => { for (const a of [...x.attributes]) { const n = a.name.toLowerCase(); if (n.startsWith('on') || ['style', 'id', 'data-mw', 'data-parsoid', 'about', 'typeof', 'srcset', 'resource', 'usemap', 'class'].includes(n) && !(n === 'class' && /infobox|wikitable/.test(a.value))) x.removeAttribute(a.name); if (/^data-(o|g|wk)/.test(n)) x.removeAttribute(a.name); } });
  b.querySelectorAll('img').forEach(im => { let s = im.getAttribute('src') || ''; if (s.startsWith('//')) s = 'https:' + s; if (!/^https:\/\/upload\.wikimedia\.org\//.test(s)) { im.remove(); return; } im.setAttribute('src', s); im.setAttribute('loading', 'lazy'); im.removeAttribute('width'); im.removeAttribute('height'); });
  b.querySelectorAll('a').forEach(a => { const h = a.getAttribute('href') || '';
    if (h.startsWith('./')) { const t = decodeURIComponent(h.slice(2).split('#')[0]).replace(/_/g, ' '); if (!t || /^(File|文件|Special|Help|Template|Category|Wikipedia|Portal|Talk|User|Draft|Module):/i.test(t)) { a.replaceWith(...a.childNodes); return; } a.setAttribute('href', '#'); a.setAttribute('data-wk', lang + '|' + t); }
    else if (/^(https?:)?\/\//.test(h)) { a.setAttribute('href', h.startsWith('//') ? 'https:' + h : h); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
    else a.removeAttribute('href'); });
  b.querySelectorAll('a[href]').forEach(a => { if (!/^(#|https:\/\/|http:\/\/)/.test(a.getAttribute('href'))) a.removeAttribute('href'); });
  return b.innerHTML;
};
const photoBox = s => s && s.thumbnail && /^https:\/\/upload\.wikimedia\.org\//.test(s.thumbnail.source) ? `<figure class="photo"><img src="${esc(s.thumbnail.source)}" alt="${esc(s.title)}" loading="lazy"><span>${esc(P('图：维基百科（CC BY-SA）', 'Picture: Wikipedia (CC BY-SA)'))}</span></figure>` : '';
let renderSeq = 0;
const addPhoto = (q, seq) => { if (!q) return; wsummary('en', q.replace(/\s*\(.*?\)/g, '')).then(s => { if (seq !== renderSeq) return; const h = photoBox(s), ph = $('mphoto'); if (h && ph) ph.innerHTML = h; }).catch(() => {}); };

// ===== 通用部件 =====
const o = (t, id) => `data-o="${t}:${esc(id)}"`;
const row = (t, id, c, title, sub, y, y2) => `<button type="button" class="row" style="--c:${c}" ${o(t, id)}><span><span class="t">${title}</span><span class="s">${sub}</span></span><span class="y"><b>${y}</b>${y2 || ''}</span></button>`;
const chip = (t, id, label) => `<button type="button" class="chip" ${o(t, id)}>${label}</button>`;
const eChip = e => chip('e', e.i, `${esc(evY(e))} ${esc(P(e.zh, e.en))}`);
const rChip = c => chip('r', c.i, `${esc(P(c.zh, c.en))}<span class="small"> ${esc(chT(c))}</span>`);
const perChip = p => chip('p', p.id, esc(P(p.zh, p.en)));
const sec = (zh, en, arr, f, max = 30) => arr.length ? `<h3>${esc(S(zh, en))} (${arr.length})</h3><div class="chips">${arr.slice(0, max).map(f).join('')}${arr.length > max ? '<span class="small">…</span>' : ''}</div>` : '';
const fact = (zh, en, val, w) => `<div${w ? ' class="w"' : ''}><span>${esc(S(zh, en))}</span>${val}</div>`;
const nav2 = (t, pv, nx) => `<div class="nav2"><button type="button" ${pv != null ? o(t, pv) : 'disabled'}>‹ ${esc(P('上一项', 'Previous'))}</button><button type="button" ${nx != null ? o(t, nx) : 'disabled'}>${esc(P('下一项', 'Next'))} ›</button></div>`;
const step = (t, i, len) => nav2(t, i > 0 ? i - 1 : null, i < len - 1 ? i + 1 : null);
const head = (zh, en, lzh, len) => `<h2>${H(zh, en)}</h2>${lzh ? `<p class="lead">${H(lzh, len)}</p>` : ''}`;
const h3 = (zh, en) => `<h3>${H(zh, en)}</h3>`;
const chips = (id, list, cur, attr) => `<div class="chips" id="${id}">${list.map(([k, l]) => `<button type="button" class="chip${k === cur ? ' sel' : ''}" data-${attr}="${k}" aria-pressed="${k === cur}">${esc(l)}</button>`).join('')}</div>`;
const table = (heads, body) => `<div class="scroll"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="name"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const tl = list => `<div class="tl">${list.map(q => `<div class="it"><b>${esc(q[0])}</b><div>${A(q[1])}</div></div>`).join('')}</div>`;
const cards = list => `<div class="def">${list.map(x => `<div class="card"><b>${A(x[0])}</b><p>${A(x[1])}</p></div>`).join('')}</div>`;
const tree = list => list.map(n => `<li><div class="node"><b>${A(n[0])}</b><span>${A(n[1])}</span></div>${n[2] && n[2].length ? `<ul class="tree">${tree(n[2])}</ul>` : ''}</li>`).join('');
const none = () => `<p class="small">${esc(P('没有找到匹配的条目。', 'Nothing matches.'))}</p>`;
const match = (q, ...f) => !q || f.join(' ').toLowerCase().includes(q);
const search = (id, ph, val) => `<input id="${id}" type="search" aria-label="${esc(ph)}" placeholder="${esc(ph)}" value="${esc(val)}">`;

// ===== 标签 =====
const TABS = [['overview','总览','Overview'],['timeline','时间轴','Timeline'],['periods','时期','Periods'],['chairs','主席','Fed chairs'],['fed','美联储','The Fed'],['events','大事','Events'],['crises','危机','Crises'],['stories','故事','Stories'],['map','地图','Maps'],['graph','关系图','Links'],['people','人物','People'],['laws','法规机构','Laws'],['system','体系术语','System'],['ahead','未来','Ahead'],['parallel','同期','China & MY'],['media','视频','Videos'],['charts','图表','Charts'],['sources','资料','Sources']];
const D_ = {};   // per-view draw functions
const V = id => $('v-' + id);

// ----- 总览
D_.overview = () => {
  V('overview').innerHTML = head('从泥板借据到数字货币：五千年金融史', 'Five thousand years of finance, from clay tablets to digital money', '点任意色块打开该时期的介绍、大事和同时期的中国。重点在美国与美联储。', 'Tap a block for that period, its events and China at the same time. The focus is the US and the Federal Reserve.')
    + `<h3>${H('现在的美联储', 'The Fed now')}</h3><div class="now">${G0.now.map(n => `<div><span>${A(n[0])}</span><b>${A(n[1])}</b><span>${A(n[2])}</span>${badge(n[3])}</div>`).join('')}</div>`
    + `<div class="ribbon">${MAIN.map(p => { const w = Math.max(1.4, Math.sqrt(Math.max(3, (p.e ?? NOW + 1) - p.s)) / 4);
      return `<button type="button" ${o('p', p.id)} style="background:${col(p)};flex:${w.toFixed(2)} 1 0"><b>${esc(P(p.zh, p.en))}</b><i>${esc(fy(p.s))}</i></button>`; }).join('')}</div>`
    + `<div class="legend">${DATA.groups.filter(g => g.id !== 'money').map(g => `<span style="--c:${g.c}">${esc(P(g.zh, g.en))}</span>`).join('')}</div>`
    + `<div class="stats">${[[EV.length, '件金融大事', 'events'], [CH.length, '任联储主席', 'Fed chairs'], [PE.length + TS.length + GV.length, '位人物与官员', 'people and officials'], [CR.length, '场危机', 'crises']].map(([a, z, e]) => `<div class="stat"><b>${a}</b><span>${esc(S(z, e))}</span></div>`).join('')}</div>`
    + h3('各个阶段', 'The eras') + `<div class="groups">${DATA.groups.map(g => { const ps = PER.filter(p => p.g === g.id), ne = g.id === 'money' ? 0 : EV.filter(e => e.p.g === g.id).length;
      return `<div class="gcard" style="--c:${g.c}"><h4>${H(g.zh, g.en)}</h4><div class="small">${esc(span(Math.min(...ps.map(p => p.s)), ps.some(p => p.e == null) ? null : Math.max(...ps.map(p => p.e))))}${ne ? ' · ' + ne + P('件大事', ' events') : ''}</div><div class="chips">${ps.map(perChip).join('')}</div></div>`; }).join('')}</div>`;
};

// ----- 时间轴
const SEG = [[-3000, 500, .06], [500, 1500, .3], [1500, 1900, 1.5], [1900, NOW + 2, 9.5]];
const Y = y => { let p = 0; for (const [a, b, k] of SEG) { if (y <= b) return p + (Math.max(y, a) - a) * k; p += (b - a) * k; } return p; };
const TICKS = [-3000, -600, 500, 1000, 1500, 1600, 1700, 1800, 1850, 1900, 1925, 1950, 1975, 2000, 2025];
D_.timeline = () => {
  V('timeline').innerHTML = head('时期、货币制度与联储主席时间轴', 'Periods, money systems and Fed chairs on one timeline', '从上到下是时间。左列是金融时期，中间斜纹是并存的货币制度，右列是历任美联储主席。点色条看详情。', 'Time runs downwards: periods on the left, money systems in the middle, Fed chairs on the right. Tap a bar.')
    + `<div class="gantt" id="gantt"></div><p class="small">${esc(S('纵向比例不均匀：年代越近画得越长。', 'The scale is uneven: recent years are drawn taller.'))}</p>`;
  const g = $('gantt'), W = g.clientWidth; if (!W) return;
  const ax = 46, pw = Math.max(92, W * .26), mw = Math.max(52, W * .16), lw = W - ax - mw - pw - 8;
  g.style.height = Y(NOW + 1.5) + 'px'; g.style.marginTop = '40px';
  let h = TICKS.map(t => `<div class="tick" style="top:${Y(t).toFixed(1)}px"><span>${esc(fy(t))}</span></div>`).join('');
  h += `<div class="lanehd" style="left:${ax}px">${esc(P('时期', 'Periods'))}</div><div class="lanehd" style="left:${ax + lw + 4}px">${esc(P('货币', 'Money'))}</div><div class="lanehd" style="left:${W - pw}px">${esc(P('联储主席', 'Fed chairs'))}</div>`;
  const bar = (t, id, top, ht, left, w, c, cls, label, sub) => `<button type="button" class="bar ${cls}${ht < 34 ? ' tiny' : ''}" ${o(t, id)} style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${left.toFixed(1)}px;width:${w.toFixed(1)}px;background-color:${c}" title="${esc(label)}"><b>${esc(label)}</b>${ht < 34 || !sub ? '' : esc(sub)}</button>`;
  for (const p of PER) { const top = Y(p.s), ht = Math.max(15, Y(p.e ?? NOW + 1.5) - top - 1), money = p.g === 'money';
    h += bar('p', p.id, top, ht, money ? ax + lw + 4 : ax, money ? mw : lw, col(p), money ? 'period' : '', P(p.zh, p.en), span(p.s, p.e)); }
  for (const c of CH) { const top = Y(c.sy), ht = Math.max(4, Y(c.ey) - top - 1);
    h += `<button type="button" class="bar pres" ${o('r', c.i)} style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${W - pw}px;width:${pw}px;background-color:${chC(c)}" title="${esc(P(c.zh, c.en))}">${ht >= 12 ? esc(isEN() ? c.en.split(' ').pop() : c.zh) : ''}</button>`; }
  g.innerHTML = h;
};

// ----- 时期
D_.periods = () => {
  V('periods').innerHTML = head('金融史的各个时期', 'The periods of financial history', '按阶段排列，点卡片阅读详情。', 'In order. Tap a card to read more.')
    + DATA.groups.map(g => `<div class="ghead" style="--c:${g.c}">${H(g.zh, g.en)}</div><div class="dgrid">${PER.filter(p => p.g === g.id).map(p => `<button type="button" class="dcard" style="--c:${col(p)}" ${o('p', p.id)}><h4>${H(p.zh, p.en)}</h4><div class="yr">${esc(span(p.s, p.e))}</div><div class="meta">${esc(S('中心', 'Centre'))}${col2()}${esc(S(p.cz, p.ce))}<br>${esc(S('人物', 'Figures'))}${col2()}${esc(S(p.fz, p.fe))}</div></button>`).join('')}</div>`).join('');
};

// ----- 联储主席
let chQ = '', chS = 'n', bankK = 'my';
const chRows = () => { const l = CH.filter(c => match(chQ, c.zh, c.en, c.pz, c.pe, c.nz, c.ne, c.bz, c.be)); if (chS === 'l') l.sort((a, b) => b.years - a.years); if (chS === 'd') l.reverse();
  $('chList').innerHTML = l.map(c => row('r', c.i, chC(c), `<span class="num">${c.n}</span>${esc(S(c.zh, c.en))}`, esc(S(c.bz, c.be)) + ' · ' + esc(S('总统', 'President') + col2() + S(c.pz, c.pe)), chT(c), durT(c.years))).join('') || none(); };
const bankTable = () => { $('bankT').innerHTML = table([H('姓名', 'Name'), H('任期', 'Term')], GV.filter(g => g.k === bankK).map(g => [`<button type="button" ${o('v', g.i)}>${H(g.zh, g.en)}</button>`, `${g.s}–${g.e ?? fy(null)}`])); };
D_.chairs = () => {
  V('chairs').innerHTML = head('历任美联储主席', 'Chairs of the Federal Reserve', `共${CH.length}位。点任意一位看背景、任内通胀、利率、股市和大事。`, `${CH.length} chairs. Tap one for background, inflation, rates, shares and events.`)
    + `<div class="tools">${search('chq', S('搜索', 'Search'), chQ)}<select id="chs" aria-label="sort"><option value="n">${esc(P('按任次', 'By order'))}</option><option value="d">${esc(P('最新在前', 'Newest first'))}</option><option value="l">${esc(P('在任最久', 'Longest serving'))}</option></select></div><div class="rlist" id="chList"></div>`
    + h3(`美国历任财政部长（${TS.length}任次）`, `US Treasury secretaries (${TS.length} terms)`) + table([H('姓名', 'Name'), H('任期', 'Term'), H('总统', 'President')], TS.map(t => [`<button type="button" ${o('t', t.i)}>${H(t.zh, t.en)}</button>`, `${t.s}–${t.e ?? fy(null)}`, esc(t.p)]))
    + h3('其他央行掌门', 'Heads of other central banks') + chips('bankC', Object.entries(BK).map(([k, v]) => [k, P(v[0], v[1])]), bankK, 'bk') + '<div id="bankT"></div>';
  $('chs').value = chS; chRows(); bankTable();
  $('chq').oninput = e => { chQ = e.target.value.trim().toLowerCase(); chRows(); }; $('chs').oninput = e => { chS = e.target.value; chRows(); };
  $('bankC').onclick = e => { const b = e.target.closest('[data-bk]'); if (!b) return; bankK = b.dataset.bk; for (const x of $('bankC').children) x.classList.toggle('sel', x === b); bankTable(); };
};

// ----- 美联储
D_.fed = () => {
  V('fed').innerHTML = head('美联储是怎么运作的', 'How the Federal Reserve works', '为什么成立、谁说了算、手里有什么工具、缩表扩表和独立性之争。', 'Why it exists, who decides, its tools, its balance sheet and the fight over independence.')
    + h3('现在', 'Now') + `<div class="now">${G0.now.map(n => `<div><span>${A(n[0])}</span><b>${A(n[1])}</b><span>${A(n[2])}</span>${badge(n[3])}</div>`).join('')}</div>`
    + h3('为什么成立、怎样变化', 'Why it exists and how it changed') + tl(G0.why.map(w => [AP(w[0]), w[1]]))
    + h3('组织结构', 'Structure') + `<ul class="tree">${tree([G0.fedtree])}</ul>`
    + h3('12个联储区', 'The 12 districts') + `<div class="chips">${DIST && G0.districts.map((d, i) => chip('d', i + 1, `${i + 1} ${esc(S(...distName(i + 1)))}`)).join('')}</div>`
    + h3('政策工具', 'Tools') + cards(G0.tools)
    + h3('加息如何传到生活里', 'How a rate rise reaches you') + tl(G0.chain.map((c, i) => [String(i + 1), [c[0][0] + '. ' + c[1][0], c[0][1] + '：' + c[1][1]]]))
    + h3('资产负债表', 'The balance sheet') + G0.sheet.map(s => `<p class="small">${A(s[0])}</p><div class="bars">${s[1].map(r => barRow(AP(r[0]), r[1], Math.max(...s[1].map(x => x[1])), '#14532d')).join('')}</div>`).join('')
    + h3('历次量化宽松与缩表', 'Rounds of QE and QT') + table([H('时间', 'When'), H('名称', 'Name'), H('做了什么', 'What')], G0.qe.map(q => [esc(q[0]), A(q[1]), A(q[2])]))
    + h3('历次利率周期', 'Rate cycles') + table([H('时间', 'When'), H('从', 'From'), H('到', 'To'), H('背景', 'Why')], G0.cycles.map(c => [esc(c[0]), esc(c[1]) + '%', esc(c[2]) + '%', A(c[3])]))
    + h3('议息会议怎么开', 'How a meeting works') + tl(G0.meeting.map((m, i) => [String(i + 1) + '. ' + AP(m[0]), m[1]]))
    + h3('2027年会议日期（暂定）', '2027 meeting dates (tentative)') + `<div class="chips">${G0.fomc27.map(d => `<span class="chip">${esc(d[0])}${d[1] ? ' *' : ''}</span>`).join('')}</div><p class="small">${H('* 附经济预测', '* with new projections')}</p>`
    + h3('独立性与政治压力', 'Independence under pressure') + tl(G0.indep) + h3('两方观点', 'Two views') + cards(G0.debate);
};

// ----- 大事
let ecat = '', eQ = '', eG = '';
const evCard = e => `<button type="button" class="ev" style="--c:${col(e.p)}" ${o('e', e.i)}><div class="yr">${esc(evY(e))}<span class="tag">${esc(S(...CATS[e.c]))}</span>${e.cn ? `<span class="tag cn">${esc(S('中国', 'China'))}</span>` : ''}${e.my ? `<span class="tag">${esc(S('马来西亚', 'Malaysia'))}</span>` : ''}</div><div class="tt">${H(e.zh, e.en)}</div><div class="ds">${H(e.dz, e.de)}</div></button>`;
const evHit = (e, c) => !c || (c === 'cn' ? e.cn : c === 'my' ? e.my : e.c === c);
const evList = () => { const l = EV.filter(e => evHit(e, ecat) && (!eG || e.p.g === eG) && match(eQ, e.zh, e.en, e.dz, e.de, e.y));
  $('ecount').textContent = S(`共 ${l.length} 件`, `${l.length} events`); $('evList').innerHTML = l.map(evCard).join('') || none(); };
D_.events = () => {
  V('events').innerHTML = head('金融大事年表', 'Events in order', '可按类别、阶段筛选或搜索。点事件看详情和资料链接。', 'Filter by type or era, or search. Tap an event for more.')
    + `<div class="tools">${search('eq', S('搜索，例如“黄金”“银行”', 'Search'), eQ)}<select id="eg" aria-label="era"><option value="">${esc(P('全部阶段', 'All eras'))}</option>${DATA.groups.filter(g => g.id !== 'money').map(g => `<option value="${g.id}">${esc(P(g.zh, g.en))}</option>`).join('')}</select></div>`
    + chips('ecats', [['', P('全部', 'All')], ...Object.entries(CATS).map(([k, v]) => [k, P(v[0], v[1])])], ecat, 'c') + `<div class="count" id="ecount"></div><div class="etl" id="evList"></div>`;
  $('eg').value = eG; evList();
  $('eq').oninput = e => { eQ = e.target.value.trim().toLowerCase(); evList(); }; $('eg').oninput = e => { eG = e.target.value; evList(); };
  $('ecats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; ecat = b.dataset.c; for (const x of $('ecats').children) x.classList.toggle('sel', x === b); evList(); };
};

// ----- 危机 / 故事
D_.crises = () => {
  V('crises').innerHTML = head(`${CR.length}场金融危机`, `${CR.length} financial crises`, '套路相似：宽松资金或新故事 → 大量借钱 → 触发点 → 抢现金 → 出新规则。点开看起因、经过、应对和教训。', 'The same shape each time: easy money or a new story, heavy borrowing, a trigger, a rush for cash, new rules.')
    + `<div class="rlist">${CR.map(c => row('c', c.i, '#b91c1c', esc(S(c.zh, c.en)), H(c.a[0], c.a[1]), esc(c.y))).join('')}</div>`;
};
D_.stories = () => {
  V('stories').innerHTML = head('金融故事', 'Stories', '流传很广但难以证实的，文中会说明。', 'Where a story is hard to prove, it says so.')
    + `<div class="pcards">${ST.map(s => `<button type="button" class="pcard" style="text-align:left;border-top:5px solid var(--gold)" ${o('y', s.i)}><div class="small">${esc(s.y)}</div><h4>${H(s.zh, s.en)}</h4><div>${H(s.dz, s.de)}</div></button>`).join('')}</div>`;
};

// ----- 地图
let mmode = 'hubs';
const XY = (lat, lon) => [(lon + 180) * 2, (78 - lat) * 2];
const worldSvg = pins => `<div class="mapbox"><svg class="wm" viewBox="30 16 690 214" role="img" aria-label="world map"><path d="${DATA.land}" fill="var(--line)"/>${pins.map(p => { const [x, y] = XY(p.lat, p.lon); return `<g class="pin" ${o(p.t, p.id)} tabindex="0" role="button" aria-label="${esc(p.l)}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6"><title>${esc(p.l)}</title></circle></g>`; }).join('')}</svg></div><div class="chips">${pins.map(p => chip(p.t, p.id, esc(p.l))).join('')}</div>`;
D_.map = () => {
  const modes = [['hubs', P('金融中心', 'Money centres')], ['places', P('古今地名', 'Old and new names')], ['dist', P('联储12区', 'Fed districts')]];
  let h = head('金融地图', 'Maps', '点圆点、州或名称看说明。', 'Tap a dot, a state or a name.') + chips('mmodes', modes, mmode, 'mm');
  if (mmode === 'hubs') h += worldSvg(HUBS.map((p, i) => ({t: 'h', id: i, lat: p[1], lon: p[2], l: AP(p[0])})));
  else if (mmode === 'places') h += worldSvg(PLC.map(g => ({t: 'g', id: g.i, lat: g.lat, lon: g.lon, l: P(g.ozh, g.oen)}))) + table([H('旧名', 'Old name'), H('今名', 'Today'), H('说明', 'Note')], PLC.map(g => [`<button type="button" ${o('g', g.i)}>${H(g.ozh, g.oen)}</button>`, H(g.zh, g.en), H(g.dz, g.de)]));
  else {
    h += `<div class="mapbox"><svg id="map" viewBox="0 0 975 610" role="img" aria-label="Federal Reserve districts">${Object.entries(window.USMAP).map(([id, v]) => { const st = DATA.states[id]; if (!st) return ''; const d = AB[st[0]]; return `<path class="st" d="${v[0]}" fill="${d ? DCOL[d - 1] : '#94a3b8'}" ${d ? o('d', d) : ''}><title>${esc(P(st[1], st[2]))}</title></path>`; }).join('')}${Object.entries(window.USMAP).map(([id, v]) => { const st = DATA.states[id]; return st && AB[st[0]] && v[3] > 3500 ? `<text x="${v[1]}" y="${v[2] + 4}" text-anchor="middle">${AB[st[0]]}</text>` : ''; }).join('')}</svg></div>`
      + `<div class="mlegend">${G0.districts.map((d, i) => `<button type="button" ${o('d', i + 1)}><i style="--c:${DCOL[i]}"></i>${i + 1} ${esc(S(...distName(i + 1)))}</button>`).join('')}</div>`
      + `<p class="small">${H('按州着色的简化图：有些州分属两个区，这里按主要部分着色。波多黎各等属纽约区，关岛等属旧金山区。', 'Simplified by state: some states are split between two districts and are coloured by the larger part. Puerto Rico belongs to New York; Guam to San Francisco.')}</p>`;
  }
  V('map').innerHTML = h;
  $('mmodes').onclick = e => { const b = e.target.closest('[data-mm]'); if (!b) return; mmode = b.dataset.mm; D_.map(); };
};

// ----- 关系图
const RELT = {fam: ['亲属', 'Family', '#be123c'], work: ['共事与接任', 'Colleagues', '#14532d'], appoint: ['任命', 'Appointed', '#6b4c9a'], ally: ['盟友', 'Allies', '#1d4ed8'], rival: ['对手', 'Rivals', '#b91c1c'], infl: ['影响', 'Influence', '#b7791f']};
const NODE = n => { let x = CH.find(c => c.zh === n); if (x) return {t: 'r', id: x.i, en: x.en, c: '#14532d'};
  x = PE.find(c => c.zh === n); if (x) return {t: 'm', id: x.i, en: x.en, c: PCAT[x.c][2]};
  x = GV.find(c => c.zh === n); if (x) return {t: 'v', id: x.i, en: x.en, c: '#0f766e'};
  x = TS.find(c => c.zh === n); return x ? {t: 't', id: x.i, en: x.en, c: '#475569'} : {t: '', en: n, c: '#78716c'}; };
const nName = n => P(n, NODE(n).en);
const shortN = n => { const s = n.split(/[·\s]/).filter(Boolean); return s.length > 1 ? s[s.length - 1] : n; };
const deg = {}; for (const r of DATA.rel) { deg[r[0]] = (deg[r[0]] || 0) + 1; deg[r[1]] = (deg[r[1]] || 0) + 1; }
const GNODES = Object.keys(deg).sort((a, b) => deg[b] - deg[a] || a.localeCompare(b));
let gC = '凯恩斯';
const drawGraph = () => {
  const svg = $('graph'), W = svg.clientWidth; if (!W) return;
  const rel = DATA.rel.filter(r => r[0] === gC || r[1] === gC).map(r => ({n: r[0] === gC ? r[1] : r[0], t: r[2], zh: r[3], en: r[4]}));
  const n = rel.length, Hh = Math.round(W < 520 ? W * 1.05 : Math.min(600, W * .65)), cx = W / 2, cy = Hh / 2, R = Math.min(W, Hh) / 2 - 42;
  svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.setAttribute('height', Hh);
  const pts = rel.map((r, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, n), rr = n > 9 && i % 2 ? R * .62 : R; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  let h = rel.map((r, i) => `<line x1="${cx}" y1="${cy}" x2="${pts[i][0].toFixed(1)}" y2="${pts[i][1].toFixed(1)}" stroke="${RELT[r.t][2]}" stroke-width="2.5" opacity=".7"/>`).join('');
  h += rel.map((r, i) => `<g class="nd" data-g="${esc(r.n)}" tabindex="0" role="button" aria-label="${esc(nName(r.n))}"><circle cx="${pts[i][0].toFixed(1)}" cy="${pts[i][1].toFixed(1)}" r="10" fill="${NODE(r.n).c}"/><text x="${pts[i][0].toFixed(1)}" y="${(pts[i][1] + 24).toFixed(1)}" text-anchor="middle">${esc(shortN(nName(r.n)))}</text></g>`).join('');
  const C = NODE(gC);
  h += `<g class="nd" ${o(C.t, C.id)} tabindex="0" role="button" aria-label="${esc(nName(gC))}"><circle cx="${cx}" cy="${cy}" r="17" fill="${C.c}"/><text x="${cx}" y="${cy + 34}" text-anchor="middle" style="font-weight:700;font-size:14px">${esc(nName(gC))}</text></g>`;
  svg.innerHTML = h;
  $('gcount').textContent = S(`共 ${n} 条关系`, `${n} links`);
  $('glist').innerHTML = rel.map(r => `<button type="button" class="row" style="--c:${RELT[r.t][2]}" data-g="${esc(r.n)}"><span><span class="t">${esc(S(r.n, NODE(r.n).en))}</span><span class="s">${H(r.zh, r.en)}</span></span><span class="y">${esc(P(RELT[r.t][0], RELT[r.t][1]))}</span></button>`).join('');
};
D_.graph = () => {
  V('graph').innerHTML = head('人物关系图', 'Who is linked to whom', '选一位人物，或点图上任何名字把他放到中心；点中心的人物打开介绍。', 'Pick a person or tap a name to centre it; tap the centre to read about them.')
    + `<div class="tools"><select id="gsel" aria-label="person">${GNODES.map(n => `<option value="${esc(n)}">${esc(S(n, NODE(n).en))} (${deg[n]})</option>`).join('')}</select></div><div class="glegend">${Object.values(RELT).map(r => `<span style="--c:${r[2]}">${esc(P(r[0], r[1]))}</span>`).join('')}</div><div class="mapbox"><svg id="graph" role="img" aria-label="relationship map"></svg></div><div class="count" id="gcount"></div><div class="rlist2" id="glist"></div>`;
  $('gsel').value = gC; $('gsel').oninput = e => { gC = e.target.value; drawGraph(); }; drawGraph();
};

// ----- 人物
let mcat = '', mQ = '';
const peList = () => { const l = PE.filter(p => (!mcat || p.c === mcat) && match(mQ, p.zh, p.en, p.nz, p.ne));
  $('mcount').textContent = S(`共 ${l.length} 位`, `${l.length} people`);
  $('peoList').innerHTML = l.map(p => `<button type="button" class="dcard" style="--c:${PCAT[p.c][2]}" ${o('m', p.i)}><h4>${H(p.zh, p.en)}</h4><div class="yr">${esc(life(p))}</div><div class="meta">${H(p.nz, p.ne)}</div></button>`).join('') || none(); };
D_.people = () => {
  V('people').innerHTML = head('金融史人物', 'People', '政策制定者、思想家、银行家和投资家。联储主席和各国央行行长在“主席”页。', 'Policy makers, thinkers, bankers and investors. Chairs and governors are under Fed chairs.')
    + `<div class="tools">${search('mq', S('搜索人物', 'Search'), mQ)}</div>` + chips('mcats', [['', P('全部', 'All')], ...Object.entries(PCAT).map(([k, v]) => [k, P(v[0], v[1])])], mcat, 'mc') + `<div class="count" id="mcount"></div><div class="dgrid" id="peoList"></div>`;
  peList(); $('mq').oninput = e => { mQ = e.target.value.trim().toLowerCase(); peList(); };
  $('mcats').onclick = e => { const b = e.target.closest('[data-mc]'); if (!b) return; mcat = b.dataset.mc; for (const x of $('mcats').children) x.classList.toggle('sel', x === b); peList(); };
};

// ----- 法规与机构
let lmode = 'l', lQ = '';
const lawList = () => { let h = '', n = 0;
  if (lmode === 'i') for (const [k, v] of Object.entries(IK)) { const l = IN.filter(x => x.k === k && match(lQ, x.zh, x.en, x.dz, x.de)).sort((a, b) => a.y - b.y); n += l.length; if (l.length) h += `<div class="ghead" style="--c:${v[2]}">${H(v[0], v[1])}</div><div class="rlist">${l.map(x => row('i', x.i, v[2], esc(S(x.zh, x.en)), esc(P(x.dz, x.de)), x.y, esc(P(x.cz, x.ce)))).join('')}</div>`; }
  else { const l = LW.filter(x => match(lQ, x.zh, x.en, x.dz, x.de, x.y)).sort((a, b) => a.y - b.y); n = l.length; h = `<div class="rlist">${l.map(x => row('l', x.i, LK[x.k][2], esc(S(x.zh, x.en)), esc(P(x.dz, x.de)), x.y, esc(P(LK[x.k][0], LK[x.k][1])))).join('')}</div>`; }
  $('lcount').textContent = S(`共 ${n} 条`, `${n} entries`); $('lawList').innerHTML = n ? h : none(); };
D_.laws = () => {
  V('laws').innerHTML = head('法律、协定与机构', 'Laws, accords and institutions', '改变金融规则的法律和协定，以及央行、交易所、监管机构和银行。', 'The laws and accords that changed the rules, and the bodies that run finance.')
    + chips('lmodes', [['l', P('法律与协定', 'Laws and accords') + ` (${LW.length})`], ['i', P('机构', 'Institutions') + ` (${IN.length})`]], lmode, 'lm') + `<div class="tools">${search('lq', S('搜索', 'Search'), lQ)}</div><div class="count" id="lcount"></div><div id="lawList"></div>`;
  lawList(); $('lq').oninput = e => { lQ = e.target.value.trim().toLowerCase(); lawList(); };
  $('lmodes').onclick = e => { const b = e.target.closest('[data-lm]'); if (!b) return; lmode = b.dataset.lm; for (const x of $('lmodes').children) x.classList.toggle('sel', x === b); lawList(); };
};

// ----- 体系与术语
let tQ = '';
const termList = () => { const all = [...DATA.terms, ...G0.terms.map(t => ({g: '基础', zh: t[0][1], en: t[0][0], dz: t[1][1], de: t[1][0]}))];
  const seen = new Set(), l = all.filter(t => !seen.has(t.zh) && seen.add(t.zh) && match(tQ, t.zh, t.en, t.dz, t.de));
  const groups = [...new Set(l.map(t => t.g))], GE = {'货币': 'Money', '央行': 'Central banking', '经济': 'Economy', '市场': 'Markets', '银行': 'Banks', '财政': 'Public finance', '伊斯兰金融': 'Islamic finance', '数字': 'Digital', '基础': 'Basics'};
  $('terms').innerHTML = groups.map(g => `<div class="ghead" style="--c:var(--gold)">${H(g, GE[g])}</div><div class="def">${l.filter(t => t.g === g).map(t => `<div class="card"><b>${H(t.zh, t.en)}</b><p>${H(t.dz, t.de)}</p></div>`).join('')}</div>`).join('') || none(); };
D_.system = () => {
  V('system').innerHTML = head('金融体系与术语', 'The financial system and its words', '金融做什么、有哪些市场和参与者、谁监管、各国央行，以及常用术语。', 'What finance does, its markets and players, regulators, central banks and key terms.')
    + h3('金融做什么', 'What finance does') + cards(G0.jobs) + h3('各类市场', 'Markets') + cards(G0.markets) + h3('参与者', 'Players') + cards(G0.players)
    + h3('美国监管架构', 'US regulators') + `<ul class="tree">${tree([G0.ustree])}</ul>` + h3('一个银行家族的传承', 'One banking family') + `<ul class="tree">${tree([G0.morgan])}</ul>`
    + h3('各国央行现在的利率', 'Central bank rates now') + table([H('央行', 'Central bank'), H('利率', 'Rate'), H('最近', 'Latest'), H('状态', 'Status')], G0.cbs.map(c => [A(c[0]), esc(c[1]), A(c[2]), badge(c[3])])) + h3('国际机构', 'Global bodies') + cards(G0.world)
    + h3('马来西亚', 'Malaysia') + tl(G0.my) + h3('术语表', 'Glossary') + `<div class="tools">${search('tq', S('搜索术语', 'Search terms'), tQ)}</div><div id="terms"></div>`;
  termList(); $('tq').oninput = e => { tQ = e.target.value.trim().toLowerCase(); termList(); };
};

// ----- 未来
D_.ahead = () => {
  V('ahead').innerHTML = head('接下来看什么', 'What comes next', '预测值和情景不是事实，也不是投资建议。', 'Forecasts and scenarios are not facts, and this is not investment advice.')
    + h3('接下来的时间点', 'Coming dates') + tl(G0.dates)
    + h3('美联储对2027年的预测', 'What the Fed expects for 2027') + `<p class="small">${H('预测值：2026年12月9日官员预测中位数。', 'Forecast: median of officials, 9 December 2026.')} ${badge('forecast')} ${badge('pending')}</p>` + table([H('指标', 'Measure'), '2027'], G0.sep.map(r => [A([r[0], r[1]]), esc(r[2])]))
    + h3('三种情景', 'Three paths') + `<p class="small">${H('用来思考的情景，不是预言。', 'Scenarios to think with, not predictions.')}</p>` + `<div class="def">${G0.scen.map(c => `<div class="card"><b>${A(c[0])}</b><p>${A(c[1])}</p><p class="small">${A(c[2])}</p></div>`).join('')}</div>`
    + h3('长期主题', 'Longer themes') + cards(G0.themes)
    + h3('2026年市场', '2026 in markets') + `<p class="small">${H('标普500用12月30日收盘价；其余各项来自单一市场通讯（约12月21日），尚未核实。', 'S&P 500 uses the 30 December close; the other rows come from one market letter (about 21 December) and are not verified.')}</p>` + table([H('资产', 'Asset'), '2026', H('状态', 'Status')], G0.market26.map(r => [A([r[0], r[1]]), A([r[2], r[3]]), badge(r[4])]));
};

// ----- 同期
const worldIn = (a, b) => DATA.world.filter(w => w.s < b && w.e > a);
D_.parallel = () => {
  V('parallel').innerHTML = head('同一时期的中国与马来西亚', 'China and Malaysia at the same time', '世界金融的每个时期，中国是什么钱、什么制度？马来西亚又发生了什么？', 'For each period: what money China used, and what happened in Malaysia.')
    + `<div class="pcards">${MAIN.map(p => { const e = p.e ?? NOW + 1, cn = evIn(p.s, e).filter(x => x.cn), my = evIn(p.s, e).filter(x => x.my);
      return `<div class="pcard" style="border-top:5px solid ${col(p)}"><h4><button type="button" style="border:0;background:none;padding:0;text-align:left" ${o('p', p.id)}>${H(p.zh, p.en)}</button></h4><div class="small">${esc(span(p.s, p.e))}</div><div class="lab">${esc(P('同时期的中国', 'China then'))}</div>${worldIn(p.s, e).map(w => `<div>${H(w.zh, w.en)}</div>`).join('')}${cn.length ? `<div class="chips">${cn.map(eChip).join('')}</div>` : ''}${my.length ? `<div class="lab">${esc(P('马来西亚', 'Malaysia'))}</div><div class="chips">${my.map(eChip).join('')}</div>` : ''}</div>`; }).join('')}</div>`;
};

// ----- 视频
const CCL = 'PL8dPuuaLjXtPNZwz5_o_5uirJ8gQXnhEO';
const PREVIEW = /claude|anthropic/i.test(location.hostname);   // the claude.ai frame cannot show other sites
const media = (src, t) => PREVIEW ? '' : `<div class="media"><iframe src="${src}" title="${esc(t)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
D_.media = () => {
  V('media').innerHTML = head('视频与延伸学习', 'Videos', '视频来自 YouTube（英语），在 claude.ai 预览中可能放不出来，GitHub Pages 网站版可以。', 'YouTube videos in English. They may not play in the claude.ai preview.')
    + h3('Crash Course 经济学（系列课）', 'Crash Course Economics (series)') + media(`https://www.youtube-nocookie.com/embed/videoseries?list=${CCL}`, 'Crash Course Economics') + `<div class="links"><a href="https://www.youtube.com/playlist?list=${CCL}" target="_blank" rel="noopener">${esc(P('到 YouTube 打开', 'Open on YouTube'))}</a></div>`
    + h3('The Fed Today', 'The Fed Today') + media('https://www.youtube-nocookie.com/embed/jFnH9MCdpLo', 'The Fed Today') + `<div class="links"><a class="alt" href="https://www.youtube.com/watch?v=jFnH9MCdpLo" target="_blank" rel="noopener">YouTube ›</a></div>`
    + h3('银行是怎么运作的：银行史纪录片', 'How Banks Work: history of banks') + media('https://www.youtube-nocookie.com/embed/dPBZIwP-7lk', 'How Banks Work') + `<div class="links"><a class="alt" href="https://www.youtube.com/watch?v=dPBZIwP-7lk" target="_blank" rel="noopener">YouTube ›</a></div>`
    + h3('各时期视频（YouTube 搜索）', 'By period (YouTube search)') + `<div class="rlist">${MAIN.map(p => `<a class="row" style="--c:${col(p)};text-decoration:none;color:inherit" href="https://www.youtube.com/results?search_query=${enc(isEN() ? p.en + ' finance history' : p.zh + ' 金融史')}" target="_blank" rel="noopener"><span><span class="t">${esc(S(p.zh, p.en))}</span><span class="s">${esc(span(p.s, p.e))}</span></span><span class="y">YouTube ›</span></a>`).join('')}</div>`;
};

// ----- 图表
const barRow = (label, v, max, c, text, attr) => `<button type="button" class="brow" style="--c:${c}" ${attr || ''}><span class="lb">${esc(label)}</span><span class="tr"><span class="fl" style="display:block;width:${Math.max(1.5, Math.abs(v) / max * 100).toFixed(1)}%"></span></span><span class="v">${esc(text ?? v)}</span></button>`;
const bars = (rows) => { const max = Math.max(...rows.map(r => Math.abs(r.v) || 0), 1e-9); return `<div class="bars">${rows.map(r => barRow(r.l, r.v || 0, max, r.c, r.t, r.a)).join('')}</div>`; };
const lineChart = (id, series, log) => {
  const svg = $(id), W = svg.clientWidth; if (!W) return;
  const Hh = 240, m = {l: 44, r: 10, t: 12, b: 24}, all = series.flatMap(s => s.d);
  const x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0]));
  const tr = v => log ? Math.log10(v) : v, lo = Math.min(...all.map(p => tr(p[1])), log ? Infinity : 0), hi = Math.max(...all.map(p => tr(p[1])));
  const x = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), y = v => Hh - m.b - (tr(v) - lo) / (hi - lo) * (Hh - m.b - m.t);
  let ticks = [];
  if (log) { for (let e = Math.ceil(lo); e <= hi; e++) ticks.push(10 ** e); }
  else { const stepv = (hi - lo) > 16 ? 5 : (hi - lo) > 8 ? 2 : 1; for (let v = Math.ceil(lo / stepv) * stepv; v <= hi; v += stepv) ticks.push(v); }
  let h = ticks.map(v => `<line class="${v === 0 ? 'zero' : 'grid'}" x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}"/><text x="${m.l - 5}" y="${y(v) + 4}" text-anchor="end">${v.toLocaleString()}</text>`).join('');
  const n = W < 500 ? 4 : 8; for (let i = 0; i <= n; i++) { const v = Math.round(x0 + (x1 - x0) * i / n); h += `<text x="${x(Math.min(v, x1))}" y="${Hh - 6}" text-anchor="${i === 0 ? 'start' : i === n ? 'end' : 'middle'}">${v}</text>`; }
  h += series.map(s => `<path class="ln-${s.k}" d="M${s.d.map(p => x(p[0]).toFixed(1) + ',' + y(p[1]).toFixed(1)).join('L')}" fill="none"/>`).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`); svg.setAttribute('height', Hh); svg.innerHTML = h;
};
const srcPanel = ids => `<details class="srcp"><summary>${esc(S('来源与数据表', 'Source and data table'))}</summary>${ids.map(id => { const m = SR[id];
  const annual = m.frequency === 'annual' ? m.data : Object.entries(Object.fromEntries(m.data.map(d => [d[0].slice(0, 4), d])) ).map(x => x[1]);
  return `<h4>${H(m.name[0], m.name[1])}</h4><dl><dt>ID</dt><dd>${esc(m.id)}${m.official ? ' · ' + esc(m.official) : ''}</dd><dt>${esc(P('定义', 'Definition'))}</dt><dd>${esc(m.definition)}</dd><dt>${esc(P('汇总方式', 'Aggregation'))}</dt><dd>${esc(m.aggregation)}</dd><dt>${esc(P('方法', 'Method'))}</dt><dd>${esc(m.method)}</dd><dt>${esc(P('单位', 'Unit'))}</dt><dd>${esc(m.unit)}</dd><dt>${esc(P('覆盖', 'Coverage'))}</dt><dd>${esc(m.coverage.join(' – '))} (${esc(m.status)})</dd><dt>${esc(P('来源', 'Source'))}</dt><dd><a href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.url.replace(/^https:\/\//, ''))}</a></dd><dt>${esc(P('许可', 'Licence'))}</dt><dd>${esc(m.licence)}</dd><dt>${esc(P('读取日期', 'Retrieved'))}</dt><dd>${esc(m.verified)}</dd></dl>`
    + `<div class="scroll dt">${table([H('时间', 'Period'), H('数值', 'Value')], annual.slice().reverse().map(d => [esc(d[0]), d[1].toLocaleString('en-US')]))}</div>${m.frequency !== 'annual' && m.data.length > annual.length ? `<p class="small">${esc(P('月度数据：表中每年只列最后一个月。', 'Monthly series: the table lists the last month of each year.'))}</p>` : ''}`; }).join('')}</details>`;
const legendOf = list => `<div class="lgd">${list.map(([k, zh, en]) => `<span class="lg-${k}"><i></i>${esc(S(zh, en))}</span>`).join('')}</div>`;
const chartBox = (id, zh, en, szh, sen, ids, leg) => `<div class="chart"><h3>${H(zh, en)}</h3><p class="small">${H(szh, sen)}</p>${leg ? legendOf(leg) : ''}<svg class="ln" id="${id}" role="img" aria-label="${esc(P(zh, en))}"></svg>${srcPanel(ids)}</div>`;
const xy = d => d.map(p => { const k = String(p[0]); return [k.length > 4 ? +k.slice(0, 4) + (+k.slice(5, 7) - 1) / 12 : +k, p[1]]; });
D_.charts = () => {
  const chName = c => c.n + ' ' + (isEN() ? c.en.split(' ').pop() : c.zh);
  const eq = data('us.equity.price'), part = (a, b) => xy(eq.filter(d => d[0] >= a && d[0] <= b));
  V('charts').innerHTML = head('图表与总表', 'Charts and tables', `每张图注明汇总方式和来源。数据截至 ${AS_OF}。`, `Each chart states how values are aggregated and where they come from. Data to ${AS_OF}.`)
    + chartBox('cFfr', '联邦基金利率与美国通胀（年均值，1955–2025）', 'Fed funds rate and US inflation (annual averages, 1955–2025)', '两条线都是全年平均值，不是年末值或政策目标区间。单位：%', 'Both lines are calendar-year averages, not year-end values or the policy target range. Per cent.', ['us.ffr.annual', 'us.cpi.avg'], [['a', '联邦基金有效利率', 'Effective fed funds rate'], ['b', 'CPI通胀（年均）', 'CPI inflation (annual average)']])
    + chartBox('cCpi', '美国通胀与通缩（12月同比，1914–2025）', 'US inflation and deflation (December on December, 1914–2025)', '单位：%。零线以下是通缩。', 'Per cent. Below zero is deflation.', ['us.cpi.dec'])
    + chartBox('cSp', '美国股价指数（1871–2026）：1957年3月起才是标普500', 'US stock price index (1871–2026): the S&P 500 only from March 1957', '对数刻度，只计价格、不含股息、未扣通胀。月均值；最新一个月为单日数值。前两段是后人重建和前身指数。', 'Log scale, price only, no dividends, not inflation-adjusted. Monthly averages; the latest month is a single day. The first two parts are a reconstruction and a predecessor.', ['us.equity.price', 'us.equity.close'], [['c', '1871–1925 重建（Cowles）', '1871–1925 reconstruction (Cowles)'], ['b', '1926–1957.2 标普90股综合指数', '1926–Feb 1957 S&P 90-stock composite'], ['a', '1957.3 起 标普500', 'from Mar 1957 S&P 500']])
    + chartBox('cLy', '美国长期国债收益率（月均，1871–2026）', 'US long-term government bond yield (monthly, 1871–2026)', '单位：%', 'Per cent.', ['us.long.yield'])
    + chartBox('cGold', '金价（年均值，1833–2025，美元/盎司）', 'Gold price (annual averages, 1833–2025, $ per ounce)', '对数刻度。2026年尚未结束，不放年均值。', 'Log scale. No 2026 average yet.', ['gold.usd.avg', 'gold.usd.monthly'])
    + chartBox('cFx', '美元兑令吉与人民币（月均）', 'USD/MYR and USD/CNY (monthly averages)', '1美元可换多少当地货币；线往上表示当地货币变弱。', 'Units of local currency per US dollar; a rising line means a weaker local currency.', ['fx.usdmyr', 'fx.usdcny'], [['a', '令吉', 'MYR'], ['b', '人民币', 'CNY']])
    + chartBox('cMy', '马来西亚与美国通胀（年均，世界银行）', 'Inflation in Malaysia and the US (annual, World Bank)', '单位：%', 'Per cent.', ['wb.cpi.MYS', 'wb.cpi.USA'], [['a', '马来西亚', 'Malaysia'], ['b', '美国', 'United States']])
    + `<div class="chart"><h3>${H('美联储资产负债表（万亿美元）', 'Fed balance sheet ($ trillion)')}</h3><p class="small">${H('约为年末水平；2026年为12月初数值。待逐年核实。', 'About year-end levels; 2026 is early December. Pending year-by-year verification.')}</p>${bars(G0.bs.map(b => ({l: b[0], v: b[1], c: 'var(--c1)', t: b[1].toFixed(1)})))}</div>`
    + `<div class="cols2"><div class="chart"><h3>${H('主席任期（年）', 'Years in the chair')}</h3>${bars(CH.map(c => ({l: chName(c), v: c.years, c: chC(c), t: c.years.toFixed(1), a: o('r', c.i)})))}</div>`
    + `<div class="chart"><h3>${H('各主席任内平均通胀', 'Average inflation under each chair')}</h3><p class="small">${H('任内各年12月同比通胀的简单平均，粗略指标；政策影响有滞后。', 'Simple average of December-on-December inflation; policy works with a lag.')}</p>${bars(CH.map(c => ({l: chName(c), v: c.infl, c: c.infl < 0 ? 'var(--c4)' : 'var(--neg)', t: pct(c.infl), a: o('r', c.i)})))}</div>`
    + `<div class="chart"><h3>${H('各主席任内股价指数变化', 'Stock index change under each chair')}</h3><p class="small">${H('就任月与卸任月的月均值比较；1957年前为重建指数；不含股息。', 'First and last month averages; reconstructed before 1957; no dividends.')}</p>${bars(CH.map(c => ({l: chName(c), v: c.sp, c: c.sp < 0 ? 'var(--neg)' : 'var(--pos)', t: pct(c.sp), a: o('r', c.i)})))}</div>`
    + `<div class="chart"><h3>${H('各阶段大事数量', 'Events per era')}</h3>${bars(DATA.groups.filter(g => g.id !== 'money').map(g => ({l: P(g.zh, g.en), v: EV.filter(e => e.p.g === g.id).length, c: g.c})))}<h3 style="margin-top:20px">${H('大事类别', 'Events by type')}</h3>${bars(Object.entries(CATS).map(([k, v]) => ({l: P(v[0], v[1]), v: EV.filter(e => evHit(e, k)).length, c: CATC[k]})))}</div></div>`
    + h3('主席总表', 'All chairs') + table([H('主席', 'Chair'), H('任期', 'Term'), H('总统', 'Appointed by'), H('平均通胀', 'Inflation'), H('股价指数', 'Stock index')], CH.map(c => [`<button type="button" ${o('r', c.i)}>${H(c.zh, c.en)}</button>`, `${esc(dTxt(c.s))} – ${esc(dTxt(c.e))}`, H(c.pz, c.pe), pct(c.infl), pct(c.sp)]));
  lineChart('cFfr', [{d: xy(data('us.ffr.annual')), k: 'a'}, {d: xy(data('us.cpi.avg').filter(d => d[0] >= 1955)), k: 'b'}]);
  lineChart('cCpi', [{d: xy(data('us.cpi.dec')), k: 'a'}]);
  lineChart('cSp', [{d: part('1871-01', '1925-12'), k: 'c'}, {d: part('1925-12', '1957-02'), k: 'b'}, {d: part('1957-02', '2099-12'), k: 'a'}], true);
  lineChart('cLy', [{d: xy(data('us.long.yield')), k: 'a'}]);
  lineChart('cGold', [{d: xy(data('gold.usd.avg')), k: 'b'}], true);
  lineChart('cFx', [{d: xy(data('fx.usdmyr')), k: 'a'}, {d: xy(data('fx.usdcny')), k: 'b'}]);
  lineChart('cMy', [{d: xy(data('wb.cpi.MYS')), k: 'a'}, {d: xy(data('wb.cpi.USA')), k: 'b'}]);
};

// ----- 资料
D_.sources = () => {
  const rows = [['历史时期与货币制度', 'Periods and money systems', PER.length], ['金融大事', 'Events', EV.length], ['美联储主席', 'Fed chairs', CH.length], ['财政部长任次', 'Treasury secretary terms', TS.length], ['其他央行行长任次', 'Other central bank terms', GV.length], ['不重复的人物与官员', 'Unique people and officials', DATA.persons.length], ['任职记录（含联储主席与财长）', 'Appointment records', DATA.appointments.length], ['人物条目（思想家、银行家等）', 'Biography entries', PE.length], ['人物关系', 'Links between people', DATA.rel.length], ['法律与协定', 'Laws and accords', LW.length], ['机构', 'Institutions', IN.length], ['危机 / 故事', 'Crises / stories', `${CR.length} / ${ST.length}`], ['术语', 'Terms', new Set([...DATA.terms.map(t => t.zh), ...G0.terms.map(t => t[0][1])]).size]];
  const links2 = [...Object.values(DATA.sources).map(x => [`${x.publisher}: ${x.title}`, x.url]), ['FRED (St. Louis Fed)', 'https://fred.stlouisfed.org/'], ['Federal Reserve History', 'https://www.federalreservehistory.org/'], ['US Treasury: former secretaries', 'https://home.treasury.gov/about/history/prior-secretaries'], ['Bank Negara Malaysia', 'https://www.bnm.gov.my/'], ['Dataset: US CPI', 'https://github.com/datasets/cpi-us'], ['Dataset: S&P 500 and long rate (Shiller)', 'https://github.com/datasets/s-and-p-500'], ['Dataset: gold prices', 'https://github.com/datasets/gold-prices']];
  V('sources').innerHTML = head('资料来源与说明', 'Sources and notes') + h3('收录范围', 'What is in here') + table([H('内容', 'Item'), H('数量', 'Count')], rows.map(r => [H(r[0], r[1]), r[2]]))
    + `<div class="note">${H('只有标为“已核实”或“交叉核对”的说法查过来源；其余历史事实、生卒年、任期、年份和术语解释尚未逐条核实。本页内容仅供学习，不构成投资建议。', 'Only statements marked Verified or Cross-checked have been checked against a source. Other history, life dates, terms, years and definitions are not yet checked line by line. Study material, not investment advice.')}</div><p><button type="button" class="btn pri" data-go="trust">${esc(P('查看核实清单与更正记录', 'Verification register and corrections'))}</button></p>`
    + h3('资料链接', 'Links') + `<ul class="srcs">${[...G0.sources, ...links2].map(s => `<li><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join('')}</ul>`;
};

// ===== 弹窗 =====
const hist = [], modal = $('modal'), body = $('mbody');
const setHead = (title, c) => { $('mttl').textContent = title; $('shead').style.borderTopColor = c; $('mBack').style.visibility = depth() < 2 ? 'hidden' : 'visible'; };
const top_ = (zh, en, sub) => `<div id="mphoto"></div><h2>${esc(P(zh, en))}</h2><div class="sub">${LANG === 'both' ? esc(en) + ' · ' : ''}${sub}</div>`;
const both = (zh, en) => LANG === 'both' ? `<p>${esc(zh)}</p><p class="small" style="font-size:15px">${esc(en)}</p>` : `<p>${esc(P(zh, en))}</p>`;
const thenBox = y => { const w = DATA.world.find(w => y >= w.s && y < w.e); return w ? `<div class="cnbox"><b>${esc(P('同时期的中国', 'China then'))}${col2()}</b>${esc(P(w.zh, w.en))}</div>` : ''; };
const relBtn = n => deg[n] ? `<div class="chips"><button type="button" class="chip" data-g2="${esc(n)}">${esc(P(`看关系图（${deg[n]}条）`, `See links (${deg[n]})`))}</button></div>` : '';
const mention = (zh, list) => list.filter(e => (e.zh + e.dz).includes(shortN(zh)));
let render = ([t, id]) => {
  let h = '', ph = null; const seq = ++renderSeq;
  if (t === 'p') { const p = PM[id], e = p.e ?? NOW + 1, main = p.g !== 'money', k = p.i;
    setHead(P(p.zh, p.en), col(p)); ph = null;
    h = top_(p.zh, p.en, `${esc(P(GRP[p.g].zh, GRP[p.g].en))} · ${esc(span(p.s, p.e))}`)
      + `<div class="facts">${fact('中心', 'Centre', H(p.cz, p.ce), 1)}${fact('代表人物', 'Figures', H(p.fz, p.fe), 1)}</div>${both(p.dz, p.de)}<h3>${esc(P('要点', 'Highlights'))}</h3><ul>${p.hz.map((x, i) => `<li>${H(x, p.he[i])}</li>`).join('')}</ul>${thenBox(Math.max(p.s, -2999))}`
      + sec('大事', 'Events', evIn(p.s, e), eChip) + sec('在任联储主席', 'Fed chairs', p.s >= 1800 ? chIn(p.s, e) : [], rChip) + sec('法律与协定', 'Laws', LW.filter(l => main && l.y >= p.s && l.y < e), l => chip('l', l.i, `${l.y} ${esc(P(l.zh, l.en))}`))
      + links(p.zh, p.en) + nav2('p', PER[k - 1] ? PER[k - 1].id : null, PER[k + 1] ? PER[k + 1].id : null);
  } else if (t === 'r') { const c = CH[id]; setHead(S(c.zh, c.en), chC(c)); ph = c.en;
    const es = evIn(c.ys, c.ye + 1).filter(e => e.y >= c.ys), rate = c.ys >= 1955 && FFR[c.ys] != null ? (FFR[c.ye] != null ? `${FFR[c.ys]}% → ${FFR[c.ye]}%` : `${FFR[c.ys]}% → ${P('本年未公布', 'not yet published')}`) : '—';
    h = top_(c.zh, c.en, `${esc(P(`第${c.n}任`, `No. ${c.n}`))} · ${c.b}–${c.d ?? ''}`)
      + `<div class="facts">${fact('任期', 'Term', `${esc(dTxt(c.s))} – ${esc(dTxt(c.e))}`, 1)}${fact('在任时长', 'Served', esc(durT(c.years)))}${fact('任命总统', 'Appointed by', esc(S(c.pz, c.pe)))}${fact('背景', 'Background', esc(S(c.bz, c.be)), 1)}${fact('任内平均通胀', 'Average inflation', pct(c.infl))}${fact('基金利率年均（首年→末年）', 'Fed funds annual average (first → last year)', rate, 1)}${fact(c.ys < 1957 ? '股价指数（重建）' : '标普500', c.ys < 1957 ? 'Stock index (reconstructed)' : 'S&P 500', pct(c.sp))}${fact('金价', 'Gold', pct(c.gold))}</div>${both(c.nz, c.ne)}`
      + `<p class="small">${esc(P('股价和金价按就任月与卸任月的月平均值比较（1961年前金价用年均值）；不含股息，未扣通胀。', 'Shares and gold compare monthly averages of the first and last month (annual gold averages before 1961); no dividends, not inflation-adjusted.'))}</p>${relBtn(c.zh)}${thenBox(c.ys)}` + sec('任内大事', 'Events in the term', es, eChip) + links(c.zh === '杨' ? '罗伊·杨' : c.zh, c.en) + step('r', id, CH.length);
  } else if (t === 'e') { const e = EV[id]; setHead(P(e.zh, e.en), col(e.p)); ph = e.en;
    h = top_(e.zh, e.en, `${esc(evY(e))} · ${esc(P(...CATS[e.c]))}`) + `<div class="chips">${perChip(e.p)}</div>${both(e.dz, e.de)}${thenBox(e.y)}` + sec('当时的联储主席', 'Fed chair then', chIn(e.y, e.y + 1), rChip) + links(e.zh, e.en) + step('e', id, EV.length);
  } else if (t === 'c') { const c = CR[id]; setHead(P(c.zh, c.en), '#b91c1c'); ph = c.en;
    h = top_(c.zh, c.en, esc(c.y)) + [['起因', 'Cause'], ['经过', 'What happened'], ['应对', 'Response'], ['教训', 'Lesson']].map((l, i) => `<h3>${esc(S(...l))}</h3>${both(c.a[2 * i], c.a[2 * i + 1])}`).join('') + thenBox(parseInt(c.y)) + sec('当时的联储主席', 'Fed chair then', chIn(parseInt(c.y), parseInt(c.y) + 1), rChip) + links(c.zh, c.en) + step('c', id, CR.length);
  } else if (t === 'm') { const p = PE[id]; setHead(P(p.zh, p.en), PCAT[p.c][2]); ph = p.en;
    h = top_(p.zh, p.en, `${esc(life(p))} · ${esc(P(PCAT[p.c][0], PCAT[p.c][1]))}`) + both(p.nz, p.ne) + relBtn(p.zh) + (p.b !== '?' ? thenBox(+p.b + 40) : '') + sec('相关大事', 'Related events', mention(p.zh, EV), eChip) + links(p.zh, p.en) + step('m', id, PE.length);
  } else if (t === 'l') { const l = LW[id]; setHead(P(l.zh, l.en), LK[l.k][2]); ph = l.en;
    h = top_(l.zh, l.en, `${l.y} · ${esc(P(LK[l.k][0], LK[l.k][1]))}`) + `<div class="chips">${perChip(perOf(l.y))}</div>` + both(l.dz, l.de) + thenBox(l.y) + sec('当时的联储主席', 'Fed chair then', chIn(l.y, l.y + 1), rChip) + links(l.zh, l.en) + step('l', id, LW.length);
  } else if (t === 'i') { const x = IN[id]; setHead(P(x.zh, x.en), IK[x.k][2]); ph = x.en;
    h = top_(x.zh, x.en, `${x.y} · ${esc(P(x.cz, x.ce))} · ${esc(P(IK[x.k][0], IK[x.k][1]))}`) + both(x.dz, x.de) + thenBox(x.y) + sec('相关大事', 'Related events', EV.filter(e => e.zh.includes(x.zh) || e.dz.includes(x.zh)), eChip) + links(x.zh, x.en) + step('i', id, IN.length);
  } else if (t === 'y') { const s = ST[id]; setHead(P(s.zh, s.en), '#b7791f'); ph = null;
    h = top_(s.zh, s.en, esc(s.y)) + both(s.dz, s.de) + links(s.zh, s.en) + step('y', id, ST.length);
  } else if (t === 'g') { const g = PLC[id]; setHead(P(g.ozh, g.oen), '#b7791f'); ph = g.en.split(',')[0];
    h = top_(g.ozh, g.oen, `${esc(P('今名', 'Today'))}${col2()}${esc(P(g.zh, g.en))}`) + both(g.dz, g.de) + links(g.zh.replace(/.*(马来西亚|土耳其|伊拉克|玻利维亚|比利时|山西|上海)/, '') || g.zh, g.en) + step('g', id, PLC.length);
  } else if (t === 'h') { const p = HUBS[id]; setHead(AP(p[0]), '#b7791f'); ph = p[0][0].replace(/ \(.*| and .*/g, '');
    h = top_(p[0][1], p[0][0], '') + both(p[3][1], p[3][0]) + links(p[0][1], p[0][0]) + step('h', id, HUBS.length);
  } else if (t === 'd') { const n = id, [zh, en] = distName(n), sts = Object.values(DATA.states).filter(s => AB[s[0]] === n); setHead(P(`第${n}区 ${zh}`, `District ${n}: ${en}`), DCOL[n - 1]); ph = `Federal Reserve Bank of ${en}`;
    h = top_(`${zh}联储`, `Federal Reserve Bank of ${en}`, esc(P(`第${n}区`, `District ${n}`))) + `<h3>${esc(P('地图上属于本区的州', 'States shown in this district'))}</h3><div class="chips">${sts.map(s => `<span class="chip">${esc(P(s[1], s[2]))}</span>`).join('')}</div>` + links(`${zh}联邦储备银行`, `Federal Reserve Bank of ${en}`) + nav2('d', n > 1 ? n - 1 : null, n < 12 ? n + 1 : null);
  } else if (t === 't') { const x = TS[id]; setHead(P(x.zh, x.en), '#475569'); ph = x.en;
    h = top_(x.zh, x.en, `${esc(P('美国财政部长', 'US Treasury secretary'))} · ${x.s}–${x.e ?? fy(null)}`) + `<div class="facts">${fact('总统', 'President', esc(x.p), 1)}</div>` + relBtn(x.zh) + thenBox(x.s) + sec('任内大事', 'Events in the term', EV.filter(e => e.y >= x.s && e.y <= (x.e ?? NOW)), eChip, 16) + links(x.zh.replace(/\(.*/, ''), x.en) + step('t', id, TS.length);
  } else if (t === 'v') { const x = GV[id]; setHead(P(x.zh, x.en), '#0f766e'); ph = x.en;
    h = top_(x.zh, x.en, `${esc(P(...BK[x.k]))} · ${x.s}–${x.e ?? fy(null)}`) + relBtn(x.zh) + thenBox(x.s) + sec('相关大事', 'Related events', EV.filter(e => e.y >= x.s && e.y <= (x.e ?? NOW) && (x.k === 'my' ? e.my : x.k === 'cn' ? e.cn : e.c === 'f' || e.c === 'c')), eChip, 16) + links(x.zh, x.en) + step('v', id, GV.length);
  } else if (t === 'k') {
    const lang = id.slice(0, 2) === 'en' ? 'en' : 'zh', title = id.slice(3), ext = wiki(lang, title), rd = P('维基百科阅读器', 'Wikipedia');
    setHead(rd + ' · ' + title, '#14532d'); body.innerHTML = `<p class="small">${esc(P('正在载入…', 'Loading…'))}</p>`; body.scrollTop = 0;
    const open_ = `<div class="links"><a href="${esc(ext)}" target="_blank" rel="noopener">${esc(P('到维基百科打开', 'Open on Wikipedia'))}</a></div>`;
    (async () => { try {
      const s = await wsummary(lang, title); if (seq !== renderSeq) return;
      if (!s) { body.innerHTML = `<p>${esc(P('没有找到对应的条目。', 'No article found.'))}</p>` + open_; return; }
      const page = (s.titles && s.titles.canonical) || s.title.replace(/ /g, '_');
      const html = await wget(lang, `/api/rest_v1/page/html/${enc(page)}?redirect=true`); if (seq !== renderSeq) return;
      body.innerHTML = `${photoBox(s)}<h2>${esc(s.title)}</h2>${s.description ? `<div class="sub">${esc(s.description)}</div>` : ''}<div class="reader">${cleanWiki(html, lang)}</div><p class="small" style="clear:both">${esc(P('图文来源：维基百科（CC BY-SA）', 'Source: Wikipedia (CC BY-SA)'))}</p>` + open_;
      setHead(rd + ' · ' + s.title, '#14532d');
    } catch (e) { if (seq !== renderSeq) return; body.innerHTML = `<div class="note">${esc(P('这个版本不能直接载入维基百科（claude.ai 预览会拦截）。请用 GitHub Pages 网站版，或点下面的按钮。', 'Wikipedia cannot load here (the claude.ai preview blocks it). Use the GitHub Pages version or the button below.'))}</div>` + open_; } })();
    return;
  }
  body.innerHTML = h; body.scrollTop = 0; addPhoto(ph, seq); onModal(t, id);
};
let onModal = () => {};
const NUMT = new Set(['r', 'e', 'c', 'm', 'l', 'i', 'y', 'g', 'h', 'd', 't', 'v']);
const depth = () => (history.state && history.state.d) || 0;
const viewHash = () => '#' + curView;
let opener = null;
const showModal = () => { if (!modal.classList.contains('on')) { opener = document.activeElement; modal.classList.add('on'); document.body.style.overflow = 'hidden'; $('mClose').focus({preventScroll: true}); } };
const hideModal = () => { if (!modal.classList.contains('on')) return; modal.classList.remove('on'); renderSeq++; body.innerHTML = ''; document.body.style.overflow = ''; if (opener && opener.isConnected) opener.focus({preventScroll: true}); };
const open = (t, id) => { if (!t || id === '' || id == null) return; history.pushState({d: depth() + 1}, '', viewHash() + '/' + t + ':' + encodeURIComponent(id)); route(); };
const close = () => { if (depth() > 0) history.go(-depth()); else { history.replaceState(null, '', viewHash()); hideModal(); } };
$('mClose').onclick = close;
$('mBack').onclick = () => history.back();
modal.addEventListener('click', e => { if (e.target === modal) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) close();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('g.nd, g.pin')) { e.preventDefault(); e.target.closest('g.nd, g.pin').dispatchEvent(new MouseEvent('click', {bubbles: true})); } });
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wk]');
  if (w) { e.preventDefault(); const v = w.getAttribute('data-wk'); if (v.length > 3) open('k', v); return; }
  const g2 = e.target.closest('[data-g2]');
  if (g2) { gC = g2.getAttribute('data-g2'); hideModal(); go('graph'); return; }
  const g = e.target.closest('[data-g]');
  if (g) { gC = g.getAttribute('data-g'); $('gsel').value = gC; drawGraph(); $('graph').scrollIntoView({block: 'nearest'}); return; }
  const b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
  const v = b.getAttribute('data-o'), k = v.indexOf(':'), t = v.slice(0, k), id = v.slice(k + 1);
  open(t, NUMT.has(t) ? +id : id);
});

// ===== 导航外壳 navigation shell =====
const GROUPS = [['home', '首页', 'Home', ['overview'], '⌂'], ['history', '历史', 'History', ['timeline', 'periods', 'events', 'crises', 'stories', 'parallel'], '◷'], ['systemg', '体系', 'System', ['fed', 'chairs', 'system', 'laws', 'map'], '▦'], ['markets', '市场', 'Markets', ['charts', 'ahead'], '↗'], ['library', '资料库', 'Library', ['people', 'graph', 'media', 'sources'], '☰']];
const tabInfo = v => TABS.find(t => t[0] === v);
const groupOf = v => GROUPS.find(g => g[3].includes(v)) || GROUPS[0];
const lastIn = {};
const addView = (id, zh, en, gid) => { TABS.push([id, zh, en]); GROUPS.find(g => g[0] === gid)[3].push(id);
  const s = document.createElement('section'); s.className = 'view'; s.id = 'v-' + id; $('foot').before(s); };
const addGroup = (gid, zh, en, at) => GROUPS.splice(at, 0, [gid, zh, en, []]);
const navBtn = (v, label, small, on, icon) => `<button type="button" data-v="${v}"${on ? ' aria-current="page"' : ''}>${icon ? `<i aria-hidden="true">${icon}</i>` : ''}<span>${esc(label)}</span>${small ? `<small>${esc(small)}</small>` : ''}</button>`;
const drawNav = () => {
  const g = groupOf(curView), t = tabInfo(curView);
  $('primary').innerHTML = GROUPS.map(x => navBtn(lastIn[x[0]] || x[3][0], P(x[1], x[2]), LANG === 'both' ? x[2] : '', x === g, x[4])).join('');
  $('tabs').innerHTML = g[3].length > 1 ? g[3].map(v => { const t = tabInfo(v); return navBtn(v, P(t[1], t[2]), '', v === curView); }).join('') : '';
  $('side').innerHTML = GROUPS.map(x => `<div class="sgrp">${esc(P(x[1], x[2]))}</div>` + x[3].map(v => { const t = tabInfo(v); return navBtn(v, P(t[1], t[2]), LANG === 'both' ? t[2] : '', v === curView); }).join('')).join('');
  $('crumbs').innerHTML = curView === 'overview' ? '' : `<button type="button" data-v="overview">${esc(P('首页', 'Home'))}</button><span>›</span><button type="button" data-v="${g[3][0]}">${esc(P(g[1], g[2]))}</button><span>›</span><b aria-current="page">${esc(P(t[1], t[2]))}</b>`;
  const c = $('tabs').querySelector('[aria-current]'); if (c) $('tabs').scrollLeft = Math.max(0, c.offsetLeft - $('tabs').clientWidth / 2 + c.clientWidth / 2);
};
const show = v => {
  if (!tabInfo(v)) v = 'overview';
  curView = v; lastIn[groupOf(v)[0]] = v; store.set('fin-tab', v);
  for (const [x] of TABS) V(x).classList.toggle('on', x === v);
  D_[v](); drawNav();
};
let drawn = false;
const route = () => {
  const [v, art] = location.hash.slice(1).split('/');
  if (v === 'main') return;
  const view = tabInfo(v) ? v : (drawn ? curView : 'overview');
  if (!drawn || view !== curView) { show(view); drawn = true; }
  const k = art ? art.indexOf(':') : -1;
  if (k > 0) { const t = art.slice(0, k); let id = art.slice(k + 1); try { id = decodeURIComponent(id); } catch (e) {} if (NUMT.has(t)) id = +id;
    try { showModal(); render([t, id]); } catch (e) { hideModal(); history.replaceState(null, '', viewHash()); } }
  else hideModal();
};
const go = v => { if (location.hash !== '#' + v || depth()) history.pushState(null, '', '#' + v); route(); window.scrollTo({top: 0}); };
const paint = () => {
  document.documentElement.lang = isEN() ? 'en' : 'zh-CN';
  $('htitle').textContent = P('金融全史', 'Finance History');
  $('hsub').textContent = CONFIG.label + ' · ' + P('数据截至 ', 'Data to ') + AS_OF;
  $('foot').textContent = P('本页内容由 Claude 整理，供学习参考，不构成投资建议。只有标注“已核实”的说法查过来源。', 'Compiled by Claude for study, not investment advice. Only statements marked Verified have been checked at a source.');
  $('offline').textContent = P('离线中：显示的是已保存的内容，数据可能不是最新。', 'Offline: showing saved content, which may be out of date.');
  $('offline').hidden = navigator.onLine !== false;
  document.querySelectorAll('[data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === LANG));
  setTheme(document.documentElement.classList.contains('dark'));
};
addEventListener('online', () => paint()); addEventListener('offline', () => paint());
const setTheme = dark => { document.documentElement.classList.toggle('dark', dark); $('themeBtn').textContent = dark ? '☀' : '☾'; $('themeBtn').setAttribute('aria-label', dark ? P('浅色模式', 'Light mode') : P('深色模式', 'Dark mode')); $('themeBtn').setAttribute('aria-pressed', dark); store.set('fin-mode', dark ? 'dark' : 'light'); };
$('themeBtn').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));
const SIZES = [1, 1.12, 1.25];
const setSize = i => { document.querySelector('main').style.zoom = SIZES[i]; store.set('size', i); };
document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { LANG = b.dataset.l; store.set('fin-lang', LANG); paint(); show(curView); });
for (const box of ['primary', 'tabs', 'side', 'crumbs']) $(box).onclick = e => { const b = e.target.closest('[data-v]'); if (b) go(b.dataset.v); };
addEventListener('popstate', () => route());
document.querySelector('.skip').onclick = e => { e.preventDefault(); $('main').focus(); };
let lastW = innerWidth, rt = 0;
addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rt); rt = setTimeout(() => { if (['timeline', 'graph', 'charts', 'explorer'].includes(curView)) D_[curView](); }, 150); });
let curView = 'overview';
