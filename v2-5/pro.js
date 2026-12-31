// ===== V2: home dashboard, search, glossary pop-up =====
const TERMS = (() => { const seen = new Set(); return [...DATA.terms, ...G0.terms.map(t => ({g: '基础', zh: t[0][1], en: t[0][0], dz: t[1][1], de: t[1][0]}))].filter(t => !seen.has(t.zh) && seen.add(t.zh)).map((t, i) => ({...t, i})); })();
const baseRender = render;
render = entry => { const [t, id] = entry;
  if (t !== 'w') return baseRender(entry);
  const x = TERMS[id]; ++renderSeq; setHead(P(x.zh, x.en), '#b8892b');
  body.innerHTML = top_(x.zh, x.en, esc(P('术语', 'Term'))) + both(x.dz, x.de) + links(x.zh, x.en) + step('w', id, TERMS.length); body.scrollTop = 0; onModal(t, id); };
NUMT.add('w');
const INDEX = () => [
  ...EV.map(e => ['e', e.i, e.zh, e.en, e.dz + e.de + ' ' + e.y, P('大事', 'Event')]),
  ...CH.map(c => ['r', c.i, c.zh, c.en, c.nz + c.ne, P('主席', 'Chair')]),
  ...PE.map(p => ['m', p.i, p.zh, p.en, p.nz + p.ne, P('人物', 'Person')]),
  ...CR.map(c => ['c', c.i, c.zh, c.en, c.a.join(' ') + c.y, P('危机', 'Crisis')]),
  ...LW.map(l => ['l', l.i, l.zh, l.en, l.dz + l.de + l.y, P('法规', 'Law')]),
  ...IN.map(x => ['i', x.i, x.zh, x.en, x.dz + x.de, P('机构', 'Institution')]),
  ...TERMS.map(x => ['w', x.i, x.zh, x.en, x.dz + x.de, P('术语', 'Term')]),
  ...ST.map(s => ['y', s.i, s.zh, s.en, s.dz + s.de, P('故事', 'Story')]),
  ...PER.map(p => ['p', p.id, p.zh, p.en, p.dz + p.de, P('时期', 'Period')])];
const searchFor = q => { q = q.trim().toLowerCase(); if (!q) return [];
  return INDEX().map(x => [x, (x[2] + ' ' + x[3]).toLowerCase().includes(q) ? 2 : x[4].toLowerCase().includes(q) ? 1 : 0]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
const drawSearch = () => { const q = $('sq').value, r = searchFor(q);
  $('sres').innerHTML = !q.trim() ? `<p class="small">${esc(P('搜索大事、人物、主席、危机、法规、机构和术语。', 'Search events, people, chairs, crises, laws, institutions and terms.'))}</p>`
    : `<p class="small">${esc(S(`共 ${r.length} 条`, `${r.length} results`))}</p><div class="rlist">${r.slice(0, 60).map(x => row(x[0], x[1], '#b8892b', esc(S(x[2], x[3])), '', esc(x[5]))).join('')}</div>`; };
const openSearch = () => { $('search').classList.add('on'); $('sq').placeholder = P('搜索…', 'Search…'); drawSearch(); $('sq').focus(); };
const closeSearch = () => $('search').classList.remove('on');
$('qBtn').onclick = openSearch; $('sx').onclick = closeSearch; $('sq').oninput = drawSearch;
$('search').addEventListener('click', e => { if (e.target === $('search')) closeSearch(); });
document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); openSearch(); } if (e.key === 'Escape' && !modal.classList.contains('on')) closeSearch(); });
const dayN = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const TILES = [['timeline', '🕰', '时间轴', 'Timeline', '时期、货币制度、主席', 'Periods, money, chairs'], ['fed', '🏛', '美联储', 'The Fed', '结构、工具、独立性', 'Structure, tools, independence'], ['chairs', '👤', '历任主席', 'Chairs', '任内通胀与市场', 'Inflation and markets'], ['events', '📜', '大事年表', 'Events', `${EV.length}件`, `${EV.length} entries`], ['crises', '⚠', '金融危机', 'Crises', '起因、经过、教训', 'Cause, course, lesson'], ['charts', '📈', '图表', 'Charts', '利率、通胀、股市、金价', 'Rates, prices, shares, gold'], ['map', '🗺', '地图', 'Maps', '金融中心与联储12区', 'Centres and Fed districts'], ['graph', '🔗', '关系图', 'Links', '谁影响了谁', 'Who shaped whom']];
const tile = (v, ic, zh, en, dz, de) => `<button type="button" class="tile" data-go="${v}"><i aria-hidden="true">${ic}</i><b>${esc(S(zh, en))}</b><span>${esc(P(dz, de))}</span></button>`;
let extraHome = () => '';
const snapshot = () => { const c = SR['us.equity.close'].data, ffr = SR['us.ffr.annual'].data.slice(-1)[0];
  const card = (zh, en, val, when, st, sz, se) => `<div><span>${H(zh, en)}</span><b>${val}</b><span>${esc(P(sz, se))} · ${esc(when)}</span>${badge(st)}</div>`;
  return h3('最新数据快照', 'Latest data snapshot') + `<div class="now snap">`
    + card('联储目标区间', 'Fed target range', '4.00–4.25%', '2026-12-09', 'verified', '当前', 'Current')
    + card('马来西亚隔夜政策利率', 'Malaysia OPR', '2.75%', '2026-11-05', 'verified', '当前', 'Current')
    + card('基金利率年均', 'Fed funds, annual average', ffr[1] + '%', String(ffr[0]), 'verified', '历史', 'Historical')
    + card('标普500收盘', 'S&P 500 close', c[c.length - 1][1].toLocaleString('en-US'), c[c.length - 1][0], 'crosschecked', '已保存', 'Saved, not live')
    + `</div><p class="small">${esc(P(`数据截至 ${AS_OF}，不是实时行情。`, `Data to ${AS_OF}. Not a live feed.`))}</p>`; };
D_.overview = () => {
  const e = EV[(dayN * 37) % EV.length], p = PE[(dayN * 11) % PE.length], w = TERMS[(dayN * 7) % TERMS.length];
  V('overview').innerHTML = `<div class="hero"><h2>${H('五千年金融史，一本读懂', 'Five thousand years of finance')}</h2><p>${H('从泥板借据到数字货币，重点讲美联储。', 'From clay tablets to digital money, with the Federal Reserve in depth.')}</p><div class="acts"><button type="button" class="btn pri" data-go="timeline">${esc(P('从时间轴开始', 'Start with the timeline'))}</button><button type="button" class="btn" id="heroQ">${esc(P('搜索', 'Search'))}</button></div></div>`
    + extraHome()
    + snapshot()
    + h3('今日一读', 'Today’s picks') + `<div class="daily"><button type="button" ${o('e', e.i)}><small>${esc(S('一件大事', 'An event'))} · ${esc(evY(e))}</small><b>${H(e.zh, e.en)}</b></button><button type="button" ${o('m', p.i)}><small>${esc(S('一位人物', 'A person'))}</small><b>${H(p.zh, p.en)}</b></button><button type="button" ${o('w', w.i)}><small>${esc(S('一个术语', 'A term'))}</small><b>${H(w.zh, w.en)}</b></button></div>`
    + h3('浏览', 'Browse') + `<div class="tiles">${TILES.map(t => tile(...t)).join('')}</div>`
    + h3('各个时期', 'Periods') + `<ol class="eras">${MAIN.map(x => `<li style="--c:${col(x)}"><button type="button" ${o('p', x.id)}><span class="yr">${esc(span(x.s, x.e))}</span><b>${H(x.zh, x.en)}</b></button></li>`).join('')}</ol>`
    + `<div class="stats">${[[EV.length, '件大事', 'events'], [CH.length, '任联储主席', 'Fed chairs'], [DATA.persons.length, '位人物与官员（不重复）', 'unique people and officials'], [DATA.claims.filter(c => c.status !== 'pending').length, '条说法查过来源', 'statements checked']].map(([a, z, e]) => `<div class="stat"><b>${a}</b><span>${esc(S(z, e))}</span></div>`).join('')}</div>`;
  $('heroQ').onclick = openSearch;
};
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) { if (modal.classList.contains('on')) close(); go(g.dataset.go); } });
