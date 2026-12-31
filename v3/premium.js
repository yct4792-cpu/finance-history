// ===== V3.0: Finance History 360 home, technology history, knowledge network, presentation mode, levels, notes, records, product pages =====
const BRAND = () => P('金融全史 360', 'Finance History 360');
const TAG = ['读懂过去，看清金融体系，理解金融世界。', 'Understand the past. Explore the financial system. Make sense of the financial world.'];
const WEEK = Math.floor(dayN / 7);
const level = () => +(store.get('level') || 2);
const notes = () => { try { return JSON.parse(store.get('notes')) || {}; } catch (e) { return {}; } };
const label = k => ({current: S('当前', 'Current'), saved: S('已保存', 'Saved'), historical: S('历史', 'Historical'), preliminary: S('初步', 'Preliminary'), projected: S('预测', 'Projected')})[k];
const lbl = (k, date) => `<span class="small">${esc(label(k))} · ${esc(date)}</span>`;

// ---------- home ----------
const sinceYears = (id, n) => { const d = data(id), last = d[d.length - 1][0], from = `${+last.slice(0, 4) - n}${last.slice(4)}`; return C.rebase(d.filter(x => x[0] >= from)); };
D_.overview = () => {
  dropCharts();
  const st = ST[WEEK % ST.length], cr = CR[WEEK % CR.length], recent = jget('recent').slice(0, 4), done = Object.keys(pathDone()).length, total = PATHS.reduce((s, p) => s + p.steps.length, 0), log = quizLog();
  const next = PATHS.flatMap(p => p.steps.map((x, i) => ({k: `${p.id}.${i}`, x, p}))).find(s => !pathDone()[s.k]);
  const recTypes = recent.map(r => (r.h.split('/')[1] || '')[0]);
  const recos = recTypes.includes('c') ? [['lab', '危机实验室', 'Crisis lab'], ['tools', '衰退比较', 'Recession tools']] : recTypes.includes('r') ? [['fedlab', '央行实验室', 'Central bank lab'], ['tools', '当一回行长', 'Run the central bank']] : [['tm', '时光机', 'Time Machine'], ['net', '知识网络', 'Knowledge network']];
  const sec_ = (zh, en, html) => `<section class="hsec">${h3(zh, en)}${html}</section>`;
  const btn = (v, z, e, cls = '') => `<button type="button" class="btn ${cls}" data-go="${v}">${esc(P(z, e))}</button>`;
  V('overview').innerHTML = `<div class="hero"><p class="brandline">${esc(BRAND())}</p><h2>${H(TAG[0], TAG[1])}</h2><div class="acts">${btn('tm', '打开时光机', 'Open the Time Machine', 'pri')}${btn('present', '竖屏演示', 'Presentation mode')}${btn('about', '认识产品', 'About')}</div></div>`
    + sec_('本周故事', 'Featured story', `<button type="button" class="card feature" ${o('y', st.i)}><span class="small">${esc(st.y)}</span><b>${H(st.zh, st.en)}</b><span>${H(st.dz, st.de)}</span></button>`)
    + `<section class="hsec">${snapshot()}</section>`
    + sec_('继续阅读', 'Continue reading', recent.length ? `<div class="rlist">${recent.map(x => `<a class="row" style="--c:var(--gold)" href="#${esc(x.h)}" data-h="${esc(x.h)}"><span><span class="t">${esc(x.title)}</span></span><span class="y">›</span></a>`).join('')}</div>` : `<p class="small">${esc(P('打开任何条目后会出现在这里。', 'Entries you open appear here.'))}</p>`)
    + sec_('探索五千年', 'Explore 5,000 years', `<div class="chips">${DATA.groups.filter(g => g.id !== 'money').map(g => { const ps = PER.filter(p => p.g === g.id); return chip('p', ps[0].id, esc(P(g.zh, g.en))); }).join('')}</div><p>${btn('timeline', '看时间轴', 'See the timeline')}</p>`)
    + sec_('本周危机', 'Crisis of the week', `<button type="button" class="card feature" ${o('c', cr.i)}><span class="small">${esc(cr.y)}</span><b>${H(cr.zh, cr.en)}</b><span>${H(cr.a[0], cr.a[1])}</span></button>`)
    + sec_('读懂美联储', 'Understand the Fed', `<div class="tiles">${[tile('fed', '🏛', '结构与工具', 'Structure and tools', '谁决定利率', 'Who sets rates'), tile('fedlab', '🧪', '央行实验室', 'Central bank lab', '资产负债表', 'Balance sheet'), tile('chairs', '👤', '历任主席', 'Chairs', '任内数据', 'Terms in figures')].join('')}</div>`)
    + sec_('市场比较（近10年，起点=100）', 'Markets compared (10 years, start = 100)', `<div class="ch" id="hm"></div><p>${lbl('saved', `${data('us.equity.price').slice(-1)[0][0]} / ${data('gold.usd.monthly').slice(-1)[0][0]} / ${data('fx.usdmyr').slice(-1)[0][0]}`)} ${lbl('preliminary', P('股指最新一月为单日', 'latest index month is one day'))}</p><p>${btn('explorer', '打开交互图表', 'Open the explorer')}</p>`)
    + sec_('马来西亚与世界', 'Malaysia and the world', `<div class="now"><div><span>${H('马来西亚通胀', 'Malaysia inflation')}</span><b>${data('wb.cpi.MYS').slice(-1)[0][1]}%</b>${lbl('historical', String(data('wb.cpi.MYS').slice(-1)[0][0]))}</div><div><span>${H('美元/令吉', 'USD/MYR')}</span><b>${data('fx.usdmyr').slice(-1)[0][1].toFixed(3)}</b>${lbl('saved', data('fx.usdmyr').slice(-1)[0][0])}</div></div><p>${btn('mybook', '马来西亚金融史', 'Malaysian financial history')} ${btn('parallel', '同期中国与大马', 'China and Malaysia then')}</p>`)
    + sec_('为你推荐', 'Suggested next', `<div class="chips">${recos.map(r => btn(r[0], r[1], r[2])).join('')}${btn('tech', '科技投资史', 'Technology history')}</div>`)
    + sec_('我的进度', 'My progress', kpi([['路线步骤', 'Path steps', `${done} / ${total}`], ['答过的题', 'Questions answered', String(log.n)]]) + (next ? `<p>${esc(P('下一步', 'Next'))}: ${btn(next.x[0], next.x[1], next.x[2])}</p>` : '') + `<p>${btn('learn', '学习中心', 'Learning')}</p>`);
  V('overview').querySelectorAll('[data-h]').forEach(a => a.onclick = e => { e.preventDefault(); history.pushState({d: 1}, '', '#' + a.dataset.h); route(); });
  const series = [['us.equity.price', '美股指数', 'US stocks'], ['gold.usd.monthly', '黄金', 'Gold'], ['fx.usdmyr', '美元兑令吉', 'USD/MYR']];
  mkChart($('hm'), {grid: {left: 46, right: 12, top: 36, bottom: 28}, legend: {top: 0, textStyle: {color: css('--ink')}}, tooltip: {trigger: 'axis', confine: true, valueFormatter: v => v == null ? '—' : (+v).toFixed(0)}, xAxis: axis({type: 'time', splitLine: {show: false}}), yAxis: axis({type: 'value', scale: true}),
    series: series.map(([id, z, e]) => ({type: 'line', name: P(z, e), showSymbol: false, data: sinceYears(id, 10).map(x => [timeOf(x[0]), +x[1].toFixed(1)])}))});
};

// ---------- technology and investment history ----------
let techK = 'rail';
addView('tech', '科技投资史', 'Technology', 'history');
D_.tech = () => {
  const t = TECH.find(x => x.k === techK), r = t.dd ? C.recession(PX, CPIM, t.dd[0], t.dd[1]) : null;
  const rows = [['资本开支与基础设施', 'Capital spending and infrastructure', t.capex], ['投机与估值', 'Speculation and valuation', t.mania], ['收入与利润', 'Revenue and profit', t.revenue], ['失败与集中', 'Failures and concentration', t.failures], ['历史启示', 'Lesson', t.lesson]];
  V('tech').innerHTML = head('科技与投资史：从铁路到AI', 'Technology and investment: railways to AI', '同一套问题看每一次技术浪潮。文字是分析性概述，尚未逐条核实。', 'The same questions for each wave. The text is an analytical overview, not yet verified.')
    + `<div class="chips" id="tk">${TECH.map(x => `<button type="button" class="chip${x.k === techK ? ' sel' : ''}" aria-pressed="${x.k === techK}" data-tk="${x.k}">${esc(P(x.zh, x.en))}</button>`).join('')}</div>`
    + `<h3>${H(t.zh, t.en)} <span class="small">${esc(t.span)}</span></h3><p>${badge('pending')}</p><div class="def">${rows.map(x => `<div class="card"><b>${H(x[0], x[1])}</b><p>${H(x[2][0], x[2][1])}</p></div>`).join('')}</div>`
    + (r ? kpi([['相关时期美股最大跌幅（月均，全市场）', 'Fall in the whole US market then (monthly average)', p1(r.fall)]]) + `<p class="small">${esc(`${r.highAt} → ${r.lowAt}`)} · ${H('是整个市场，不是该行业。', 'This is the whole market, not the industry.')}</p>` : '');
  $('tk').onclick = e => { const b = e.target.closest('[data-tk]'); if (!b) return; techK = b.dataset.tk; D_.tech(); };
};

// ---------- knowledge network ----------
const REL = {appointed: ['任命', 'Appointed'], succeeded: ['接任', 'Succeeded by'], colleague: ['共事', 'Worked with'], family: ['亲属', 'Family'], ally: ['盟友', 'Allied with'], rival: ['对手', 'Rival of'], influenced: ['影响', 'Influenced'], during: ['任内发生', 'Occurred during'], responded: ['应对', 'Responded to']};
const BASIS = {documented: ['有记录', 'Documented'], derived: ['按日期推算', 'Derived from dates'], unverified: ['解读·未核实', 'Interpretation, not verified']};
const EDGES = (() => { const out = [], add = (a, b, t, basis) => out.push({a, b, t, basis});
  const map = {fam: 'family', work: 'colleague', appoint: 'appointed', ally: 'ally', rival: 'rival', infl: 'influenced'};
  for (const r of DATA.rel) add(r[0], r[1], map[r[2]] || 'colleague', 'unverified');
  CH.forEach((c, i) => { add(c.pz + '（总统）', c.zh, 'appointed', 'unverified'); if (CH[i + 1]) add(c.zh, CH[i + 1].zh, 'succeeded', 'derived');
    EV.filter(e => e.key && e.y > c.ys && e.y <= c.ye).forEach(e => add(e.zh, c.zh, 'during', 'derived'));
    CR.filter(x => { const y = parseInt(x.y); return y >= c.ys && y <= c.ye && y > 1913; }).forEach(x => add(c.zh, x.zh, 'responded', 'unverified')); });
  return out; })();
const NNAME = (() => { const m = {}; CH.forEach(c => m[c.zh] = [c.en, 'r', c.i]); PE.forEach(p => m[p.zh] = m[p.zh] || [p.en, 'm', p.i]); GV.forEach(g => m[g.zh] = m[g.zh] || [g.en, 'v', g.i]); TS.forEach(t => m[t.zh] = m[t.zh] || [t.en, 't', t.i]); EV.forEach(e => m[e.zh] = m[e.zh] || [e.en, 'e', e.i]); CR.forEach(c => m[c.zh] = m[c.zh] || [c.en, 'c', c.i]); CH.forEach(c => m[c.pz + '（总统）'] = ['President ' + c.pe, null, null]); return m; })();
const nn = z => P(z, (NNAME[z] || [z])[0]);
const NET = {c: '沃尔克', depth: 1, off: new Set()};
const drawNet = () => {
  dropCharts(); const allowed = EDGES.filter(e => !NET.off.has(e.t));
  let nodes = new Set([NET.c]), edges = [];
  for (let d = 0; d < NET.depth; d++) { const add = allowed.filter(e => nodes.has(e.a) || nodes.has(e.b)); add.forEach(e => { nodes.add(e.a); nodes.add(e.b); }); }
  edges = allowed.filter(e => nodes.has(e.a) && nodes.has(e.b) && (NET.depth > 1 || e.a === NET.c || e.b === NET.c));
  const uniq = new Set(); edges = edges.filter(e => { const k = e.a + e.b + e.t; return !uniq.has(k) && uniq.add(k); });
  nodes = [...new Set([NET.c, ...edges.flatMap(e => [e.a, e.b])])].slice(0, 60);
  mkChart($('netC'), {tooltip: {confine: true, formatter: p => p.dataType === 'edge' ? p.data.tip : p.data.label}, series: [{type: 'graph', layout: 'none', roam: true, left: 56, right: 56, top: 40, bottom: 40, label: {show: true, position: 'bottom', color: css('--ink'), formatter: p => p.data.label, fontSize: 11}, labelLayout: {hideOverlap: true},
    edgeSymbol: ['none', 'arrow'], edgeSymbolSize: 7, lineStyle: {color: css('--ink2'), opacity: .55, curveness: .15},
    data: nodes.map((n, i) => ({name: n, x: i ? Math.cos(2 * Math.PI * (i - 1) / Math.max(1, nodes.length - 1) - Math.PI / 2) * (nodes.length > 14 && i % 2 ? 62 : 100) : 0, y: i ? Math.sin(2 * Math.PI * (i - 1) / Math.max(1, nodes.length - 1) - Math.PI / 2) * (nodes.length > 14 && i % 2 ? 62 : 100) : 0, label: nn(n), symbolSize: n === NET.c ? 26 : 12, itemStyle: {color: n === NET.c ? css('--gold') : css('--c1')}})),
    links: edges.filter(e => nodes.includes(e.a) && nodes.includes(e.b)).map(e => ({source: e.a, target: e.b, tip: `${nn(e.a)} — ${P(...REL[e.t])} → ${nn(e.b)}`}))}]})?.on('click', p => { if (p.dataType === 'node' && p.name !== NET.c) { NET.c = p.name; $('netQ').value = nn(NET.c); drawNet(); } });
  const info = NNAME[NET.c];
  $('netL').innerHTML = `<p>${info && info[1] ? chip(info[1], info[2], esc(P('打开', 'Open') + col2() + nn(NET.c))) : esc(nn(NET.c))} <span class="small">${esc(S(`${edges.length} 条关系`, `${edges.length} links`))}</span></p>`
    + table([H('从', 'From'), H('关系', 'Relation'), H('到', 'To'), H('依据', 'Basis')], edges.slice(0, 120).map(e => [`<button type="button" data-n="${esc(e.a)}">${esc(nn(e.a))}</button>`, esc(P(...REL[e.t])), `<button type="button" data-n="${esc(e.b)}">${esc(nn(e.b))}</button>`, esc(P(...BASIS[e.basis]))]));
};
addView('net', '知识网络', 'Network', 'library');
D_.net = () => {
  const names = [...new Set(EDGES.flatMap(e => [e.a, e.b]))];
  V('net').innerHTML = head('知识网络', 'Knowledge network', '人物、事件和危机之间带类型的关系。点节点换中心，双指缩放。“解读”不是经核实的事实。', 'Typed links between people, events and crises. Tap a node to recentre; pinch to zoom. Interpretation is not verified fact.')
    + `<div class="form">${fld('netQ', '查找', 'Find', nn(NET.c), 'type="search" list="netN"')}${sel('netD', '展开层数', 'Depth', [[1, '1'], [2, '2']], NET.depth)}</div><datalist id="netN">${names.map(n => `<option value="${esc(nn(n))}">`).join('')}</datalist>`
    + `<div class="chips" id="netT">${Object.entries(REL).map(([k, v]) => `<button type="button" class="chip${NET.off.has(k) ? '' : ' sel'}" aria-pressed="${!NET.off.has(k)}" data-rt="${k}">${esc(P(...v))}</button>`).join('')}</div><div class="ch tall" id="netC"></div><div id="netL"></div>`;
  $('netQ').onchange = e => { const q = e.target.value.trim().toLowerCase(); const hit = names.find(n => nn(n).toLowerCase() === q) || names.find(n => (n + ' ' + nn(n) + ' ' + (NNAME[n] || [''])[0]).toLowerCase().includes(q)); if (hit) { NET.c = hit; e.target.value = nn(hit); drawNet(); } };
  $('netD').onchange = e => { NET.depth = +e.target.value; drawNet(); };
  $('netT').onclick = e => { const b = e.target.closest('[data-rt]'); if (!b) return; const k = b.dataset.rt; NET.off.has(k) ? NET.off.delete(k) : NET.off.add(k); b.classList.toggle('sel'); b.setAttribute('aria-pressed', !NET.off.has(k)); drawNet(); };
  $('netL').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; NET.c = b.dataset.n; $('netQ').value = nn(NET.c); drawNet(); $('netC').scrollIntoView({block: 'nearest'}); };
  drawNet();
};

// ---------- 9:16 presentation mode, drawn on a canvas so frames export as images ----------
const W_ = 1080, H_ = 1920;
const deck = k => {
  const title = (z, e, sz, se) => ({kind: 'title', z, e, sz, se});
  if (k === 'line') return [title('五千年金融史', 'Five thousand years of finance', '一分钟走一遍', 'A walk through in a minute'), {kind: 'timeline', z: '关键时刻', e: 'Turning points', items: EV.filter(e => e.key && e.y >= 1600).filter((e, i, a) => i % Math.ceil(a.length / 8) === 0).slice(0, 8)}, {kind: 'ba', z: '钱的样子变了', e: 'Money changed shape', a: ['以前：金属钱币', 'Then: metal coins'], b: ['现在：账户里的数字', 'Now: numbers in accounts']}];
  const d = DEEP[k];
  return [title(d.zh, d.en, d.years, d.years), {kind: 'flow', z: '怎么发生的', e: 'How it happened', items: d.flow}, {kind: 'chart', z: SR[d.chart.series].name[0], e: SR[d.chart.series].name[1], pts: data(d.chart.series).filter(x => x[0] >= d.chart.from && x[0] <= d.chart.to), marks: d.chart.marks, src: SR[d.chart.series].url},
    {kind: 'story', z: '要点', e: 'What to remember', items: d.sections.filter(s => s[1] === 'Lessons' || s[1] === 'Summary').flatMap(s => s[2]).map(p => [p[0], p[1]])},
    {kind: 'ba', z: '之前与之后', e: 'Before and after', a: k === 'afc' ? ['之前：钉住汇率、高增长', 'Before: pegs and fast growth'] : ['之前：房价上涨、放贷宽松', 'Before: rising prices, easy loans'], b: k === 'afc' ? ['之后：贬值、管制与改革', 'After: devaluation, controls and reform'] : ['之后：零利率与新监管', 'After: zero rates and new rules']}];
};
const PR = {k: 'line', i: 0, t: 0, raf: 0, playing: false};
const wrap = (g, text, maxW) => { const words = /[\u3400-\u9fff]/.test(text) ? [...text] : text.split(/(?<=\s)/), lines = []; let l = ''; for (const w of words) { if (l && g.measureText(l + w).width > maxW && !/^[，。、；：！？）”]/.test(w)) { lines.push(l); l = w; } else l += w; } if (l) lines.push(l); return lines; };
const put = (g, text, x, y, size, color, weight = 400, maxW = 920, lh = 1.35) => { g.font = `${weight} ${size}px "Noto Sans SC", Inter, sans-serif`; g.fillStyle = color; const ls = wrap(g, text, maxW); ls.forEach((l, i) => g.fillText(l, x, y + i * size * lh)); return y + ls.length * size * lh; };
const frame = () => {
  const cv = $('cv'); if (!cv) return; const g = cv.getContext('2d'), s = deck(PR.k)[PR.i], p = Math.min(1, PR.t);
  const bg = g.createLinearGradient(0, 0, 0, H_); bg.addColorStop(0, '#0B1220'); bg.addColorStop(1, '#075E54'); g.fillStyle = bg; g.fillRect(0, 0, W_, H_);
  g.textBaseline = 'top'; g.textAlign = 'left';
  put(g, 'Finance History 360 · 金融全史', 80, 90, 34, '#e8cd94', 700);
  let y = put(g, s.z, 80, 200, s.kind === 'title' ? 110 : 68, '#ffffff', 900); y = put(g, s.e, 80, y + 10, s.kind === 'title' ? 56 : 40, '#cfe0ee') + 40;
  let sub = [s.z, s.e];
  if (s.kind === 'title') { put(g, s.sz, 80, y + 80, 54, '#e8cd94', 700); put(g, s.se, 80, y + 160, 40, '#cfe0ee'); sub = [s.sz, s.se]; }
  if (s.kind === 'timeline') { const n = Math.ceil(p * s.items.length); s.items.slice(0, n).forEach((e, i) => { const yy = y + i * 150; g.fillStyle = '#B68A45'; g.beginPath(); g.arc(100, yy + 28, 14, 0, 7); g.fill(); if (i) g.fillRect(97, yy - 108, 6, 122); put(g, String(e.y), 140, yy, 46, '#e8cd94', 700); put(g, e.zh, 320, yy, 40, '#ffffff', 700, 680, 1.2); put(g, e.en, 320, yy + 54, 26, '#cfe0ee', 400, 680, 1.2); }); const c = s.items[Math.max(0, n - 1)]; sub = [c.dz, c.de]; put(g, DATA.claims.some(x => x.status !== 'pending' && x.refs.some(r => r.startsWith('e:') && c.zh.includes(r.slice(2)))) ? '字幕已核对 Checked' : '字幕尚未核实 Subtitle not yet verified', 80, 1590, 28, '#e8cd94', 700); }
  if (s.kind === 'flow') { const n = Math.ceil(p * s.items.length); s.items.slice(0, n).forEach((x, i) => { const yy = y + i * 190; g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(80, yy, 920, 150); put(g, x[0], 120, yy + 22, 46, '#ffffff', 700, 860); put(g, x[1], 120, yy + 92, 30, '#cfe0ee', 400, 860); if (i < s.items.length - 1) put(g, '↓', 520, yy + 148, 36, '#e8cd94'); }); sub = s.items[Math.max(0, n - 1)]; }
  if (s.kind === 'chart') { const pts = s.pts, v = pts.map(x => x[1]), lo = Math.min(...v), hi = Math.max(...v), L = 130, R = 1000, T = y + 40, B = T + 760; g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2; for (let i = 0; i <= 4; i++) { const yy = B - (B - T) * i / 4; g.beginPath(); g.moveTo(L, yy); g.lineTo(R, yy); g.stroke(); put(g, (lo + (hi - lo) * i / 4).toFixed(hi < 20 ? 1 : 0), 40, yy - 16, 28, '#cfe0ee', 400, 90); }
    const n = Math.max(2, Math.ceil(p * pts.length)); g.strokeStyle = '#4fd1b5'; g.lineWidth = 7; g.beginPath(); pts.slice(0, n).forEach((q, i) => { const x = L + (R - L) * i / (pts.length - 1), yy = B - (q[1] - lo) / (hi - lo || 1) * (B - T); i ? g.lineTo(x, yy) : g.moveTo(x, yy); }); g.stroke();
    s.marks.forEach((m, j) => { const i = pts.findIndex(q => q[0] >= m[0]); if (i >= 0 && i < n) { const x = L + (R - L) * i / (pts.length - 1); g.fillStyle = '#B68A45'; g.fillRect(x - 2, T, 4, B - T); put(g, String(j + 1), x + 8, T + j * 44, 36, '#e8cd94', 700); } });
    put(g, pts[0][0], L, B + 16, 30, '#cfe0ee'); put(g, pts[pts.length - 1][0], R - 150, B + 16, 30, '#cfe0ee'); let yy = B + 80; s.marks.forEach((m, j) => { yy = put(g, `${j + 1}. ${m[0]}  ${m[1]}`, 80, yy, 30, '#ffffff'); }); put(g, `Source: ${s.src.replace('https://', '')}`, 80, yy + 10, 24, '#cfe0ee'); }
  if (s.kind === 'story') { let yy = y; s.items.slice(0, Math.max(1, Math.ceil(p * s.items.length))).forEach(x => { yy = put(g, x[0], 80, yy, 42, '#ffffff', 700); yy = put(g, x[1], 80, yy + 6, 30, '#cfe0ee') + 40; }); }
  if (s.kind === 'ba') { const cardAt = (yy, t, color) => { g.fillStyle = color; g.fillRect(80, yy, 920, 300); put(g, t[0], 130, yy + 70, 56, '#ffffff', 700, 830); put(g, t[1], 130, yy + 190, 36, '#eef2f7', 400, 830); }; cardAt(y + 40, s.a, 'rgba(255,255,255,.12)'); if (p > .5) cardAt(y + 420, s.b, 'rgba(182,138,69,.45)'); sub = p > .5 ? s.b : s.a; }
  g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 1640, W_, 280); g.textAlign = 'center'; let yy = put(g, sub[0], 540, 1668, 40, '#ffffff', 700, 980, 1.25); put(g, sub[1], 540, Math.min(yy + 6, 1800), 30, '#cfe0ee', 400, 980, 1.2); g.textAlign = 'left';
};
const stopPR = () => { cancelAnimationFrame(PR.raf); PR.playing = false; const b = $('prPlay'); if (b) b.textContent = '▶'; };
const playPR = () => { PR.playing = true; $('prPlay').textContent = '❚❚'; let last = performance.now();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) PR.t = 1;
  const tick = now => { if (!PR.playing || curView !== 'present') return stopPR(); PR.t += (now - last) / 5000; last = now; frame(); if (PR.t >= 1.3) { if (PR.i < deck(PR.k).length - 1) { PR.i++; PR.t = 0; } else { PR.t = 1; return stopPR(); } } PR.raf = requestAnimationFrame(tick); };
  PR.raf = requestAnimationFrame(tick); };
addView('present', '演示模式', 'Present', 'library');
D_.present = () => {
  stopPR(); PR.i = 0; PR.t = 1;
  V('present').innerHTML = head('竖屏演示模式 9:16', '9:16 presentation mode', '适合手机投屏和录屏。全屏后导航隐藏；每一帧可以存成图片。', 'For screen recording and projecting. Full screen hides the navigation; any frame can be saved as an image.')
    + chips('prK', [['line', P('时间轴', 'Timeline')], ['afc', P('1997危机', '1997 crisis')], ['gfc', P('2008危机', '2008 crisis')]], PR.k, 'pk')
    + `<div class="stage" id="stage"><canvas id="cv" width="${W_}" height="${H_}" role="img" aria-label="${esc(P('演示画面', 'Presentation frame'))}"></canvas><div class="pbar"><button type="button" class="ib" id="prPrev" aria-label="previous">‹</button><button type="button" class="ib" id="prPlay" aria-label="play or pause">▶</button><button type="button" class="ib" id="prNext" aria-label="next">›</button><button type="button" class="ib" id="prPng" aria-label="save image">⤓</button><button type="button" class="ib" id="prFull" aria-label="full screen">⛶</button></div></div>`;
  $('prK').onclick = e => { const b = e.target.closest('[data-pk]'); if (!b) return; PR.k = b.dataset.pk; D_.present(); };
  const to = i => { stopPR(); PR.i = Math.max(0, Math.min(deck(PR.k).length - 1, i)); PR.t = 1; frame(); };
  $('prPrev').onclick = () => to(PR.i - 1); $('prNext').onclick = () => to(PR.i + 1);
  $('prPlay').onclick = () => { if (PR.playing) return stopPR(); if (PR.t >= 1) PR.t = 0; playPR(); };
  $('prPng').onclick = () => $('cv').toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `finance-history-360-${PR.k}-${PR.i + 1}.png`; document.body.appendChild(a); a.click(); a.remove(); });
  $('prFull').onclick = () => { const st = $('stage'); st.classList.toggle('full'); if (st.classList.contains('full') && st.requestFullscreen) st.requestFullscreen().catch(() => {}); else if (document.fullscreenElement) document.exitFullscreen(); };
  frame(); if (document.fonts) document.fonts.ready.then(frame);
};

// ---------- learning levels, assessments, completion records ----------
QUIZ.push(...QUIZ_ADV.map(q => q));
const baseQuiz = makeQuiz;
makeQuiz = () => { const r = baseQuiz(); if (level() >= 3) return r; const adv = new Set(QUIZ_ADV.map(q => q[0])); const spare = QUIZ.filter(q => !adv.has(q[0]) && !r.list.some(x => x.q[0] === q[0]));
  r.list = r.list.map(x => { if (!adv.has(x.q[0]) || !spare.length) return x; const q = spare.pop(); return {q: [q[0], q[1]], o: q[2].map(v => v.split('|')), a: q[3], why: [q[4], q[5]]}; }); return r; };
const ASSESS = {start: [0, 3, 7, 8, 4], fed: [1, 2, 5, 6, 3], my: [9, 10, 15, 11, 4]};
const passed = () => { try { return JSON.parse(store.get('passed')) || {}; } catch (e) { return {}; } };
let AS = null;
const drawAssess = () => { const box = $('asBox'); if (!AS) { box.innerHTML = ''; return; }
  if (AS.i >= AS.list.length) { const ok = AS.ok / AS.list.length >= .8; if (ok) { const d = passed(); d[AS.id] = AS_OF; store.set('passed', JSON.stringify(d)); }
    box.innerHTML = note(`评估得分 ${AS.ok} / ${AS.list.length}${ok ? '，通过。' : '，需要答对80%。'}`, `Assessment ${AS.ok} of ${AS.list.length}${ok ? ', passed.' : '; 80% is needed.'}`); drawCerts(); return; }
  const q = QUIZ[AS.list[AS.i]]; box.innerHTML = `<p class="small">${AS.i + 1} / ${AS.list.length}</p><div class="card"><b>${H(q[0], q[1])}</b></div><div class="qopts">${q[2].map((o, i) => { const [z, e] = o.split('|'); return `<button type="button" class="row" data-as="${i}"><span>${esc(S(z, e || z))}</span></button>`; }).join('')}</div>`; box.scrollIntoView({block: 'nearest'}); };
const certificate = (p, name) => { const c = document.createElement('canvas'); c.width = 1600; c.height = 1130; const g = c.getContext('2d'); g.fillStyle = '#F7F6F2'; g.fillRect(0, 0, 1600, 1130); g.strokeStyle = '#B68A45'; g.lineWidth = 14; g.strokeRect(40, 40, 1520, 1050); g.textAlign = 'center'; g.textBaseline = 'top';
  put(g, 'Finance History 360 · 金融全史 360', 800, 130, 48, '#075E54', 700, 1400); put(g, '自学完成记录  Self-study completion record', 800, 240, 40, '#0B1220', 400, 1400); put(g, name || '—', 800, 380, 90, '#0B1220', 900, 1400); put(g, p.zh, 800, 560, 56, '#0B1220', 700, 1400); put(g, p.en, 800, 650, 40, '#4d586a', 400, 1400); put(g, `评估日期 Assessed (data edition) ${passed()[p.id]}`, 800, 780, 30, '#4d586a', 400, 1400); put(g, '这是个人学习记录，不是经认可的资格证书。A personal learning record, not an accredited qualification.', 800, 920, 28, '#4d586a', 400, 1400);
  c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `finance-history-360-record-${p.id}.png`; document.body.appendChild(a); a.click(); a.remove(); }); };
const eligible = p => p.steps.every((s, i) => pathDone()[`${p.id}.${i}`]) && passed()[p.id];
const drawCerts = () => { $('certBox').innerHTML = PATHS.map(p => `<div class="pstep"><span>${H(p.zh, p.en)}<br><span class="small">${esc(passed()[p.id] ? P('评估已通过', 'Assessment passed') : P('评估未通过', 'Assessment not passed'))} · ${esc(S(`步骤 ${p.steps.filter((s, i) => pathDone()[`${p.id}.${i}`]).length}/${p.steps.length}`, `steps`))}</span></span><span><button type="button" class="chip" data-test="${p.id}">${esc(P('评估', 'Assess'))}</button> <button type="button" class="chip" data-cert="${p.id}"${eligible(p) ? '' : ' disabled'}>${esc(P('完成记录', 'Record'))}</button></span></div>`).join(''); };
const baseLearn = D_.learn;
D_.learn = () => {
  baseLearn(); AS = null;
  V('learn').querySelector('h3').insertAdjacentHTML('beforebegin', h3('学习等级', 'Level') + `<div class="chips" id="lvl">${LEVELS.map(([k, z, e]) => `<button type="button" class="chip${+k === level() ? ' sel' : ''}" aria-pressed="${+k === level()}" data-lv="${k}">${esc(P(z, e))}</button>`).join('')}</div><p class="small">${H('入门：条目里给出术语解释按钮。高级起：公式与假设自动展开，测验含进阶题。专业：来源面板也展开。', 'Beginner: term buttons inside entries. Advanced and up: formulas and assumptions open, harder questions. Professional: source panels open too.')}</p>`);
  V('learn').insertAdjacentHTML('beforeend', h3('复习卡', 'Revision') + `<p class="small" id="revN"></p><p><button type="button" class="chip" id="revOk">${esc(P('这张我会了', 'I know this one'))}</button> <button type="button" class="chip" id="revNo">${esc(P('还要复习', 'Show again'))}</button></p>` + h3('评估与完成记录', 'Assessments and records') + `<div class="form">${fld('certName', '记录上的名字（只留在本机）', 'Name on the record (stays here)', store.get('name') || '', 'type="text" maxlength="40"')}</div><div id="certBox"></div><div id="asBox" aria-live="polite"></div>`);
  const known = () => { try { return JSON.parse(store.get('cards')) || {}; } catch (e) { return {}; } };
  const nextCard = () => { const k = known(), left = TERMS.filter(t => !k[t.zh]); card = (left.length ? left : TERMS)[Math.floor(Math.random() * (left.length || TERMS.length))]; flip = false; drawCard(); };
  const count = () => { $('revN').textContent = S(`已掌握 ${Object.keys(known()).length} / ${TERMS.length}`, `${Object.keys(known()).length} of ${TERMS.length} known`); };
  $('revOk').onclick = () => { const k = known(); k[card.zh] = 1; store.set('cards', JSON.stringify(k)); count(); nextCard(); };
  $('revNo').onclick = () => { const k = known(); delete k[card.zh]; store.set('cards', JSON.stringify(k)); count(); nextCard(); };
  count(); drawCerts();
  $('lvl').onclick = e => { const b = e.target.closest('[data-lv]'); if (!b) return; store.set('level', b.dataset.lv); D_.learn(); };
  $('certName').onchange = e => store.set('name', e.target.value);
  $('certBox').onclick = e => { const t = e.target.closest('[data-test]'), c = e.target.closest('[data-cert]'); if (t) { AS = {id: t.dataset.test, list: ASSESS[t.dataset.test], i: 0, ok: 0}; drawAssess(); } if (c && !c.disabled) certificate(PATHS.find(p => p.id === c.dataset.cert), $('certName').value.trim()); };
  $('asBox').onclick = e => { const b = e.target.closest('[data-as]'); if (!b) return; if (+b.dataset.as === QUIZ[AS.list[AS.i]][3]) AS.ok++; AS.i++; drawAssess(); };
};

// ---------- notes and tap-to-explain inside entries ----------
const baseModal = onModal;
onModal = (t, id) => {
  baseModal(t, id); if (t === 'k' || t === 'w') return;
  const h = here();
  const text = [...body.querySelectorAll('p, li')].filter(x => !x.closest('.verif')).map(x => x.textContent).join(' ');
  const found = TERMS.filter(x => x.zh.length > 1 && text.includes(x.zh.replace(/[（(].*/, ''))).slice(0, level() === 1 ? 8 : 4);
  const nav = body.querySelector('.nav2');
  const html = (found.length ? `<h3>${esc(S('点一下看术语', 'Tap a term to explain'))}</h3><div class="chips">${found.map(x => chip('w', x.i, esc(P(x.zh, x.en)))).join('')}</div>` : '')
    + `<label class="fld note-f"><span>${esc(S('我的笔记（只存在本机）', 'My note (kept on this device)'))}</span><textarea id="note" rows="3">${esc(notes()[h] ? notes()[h].text : '')}</textarea></label>`;
  if (nav) nav.insertAdjacentHTML('beforebegin', html); else body.insertAdjacentHTML('beforeend', html);
  $('note').oninput = e => { const n = notes(), v = e.target.value.slice(0, 2000); if (v.trim()) n[h] = {text: v, title: TITLE()}; else delete n[h]; store.set('notes', JSON.stringify(n)); };
};
const baseSaved = D_.saved;
D_.saved = () => { baseSaved(); const n = Object.entries(notes());
  V('saved').insertAdjacentHTML('beforeend', h3('我的笔记', 'My notes') + (n.length ? `<div class="rlist">${n.map(([h, x]) => `<a class="row" style="--c:var(--emerald)" href="#${esc(h)}" data-h2="${esc(h)}"><span><span class="t">${esc(x.title)}</span><span class="s">${esc(x.text)}</span></span><span class="y">›</span></a>`).join('')}</div><p><button type="button" class="chip" id="notesX">${esc(P('导出笔记', 'Export notes'))}</button></p>` : `<p class="small">${esc(P('在任一条目底部写笔记。', 'Write a note at the bottom of any entry.'))}</p>`));
  V('saved').querySelectorAll('[data-h2]').forEach(a => a.onclick = e => { e.preventDefault(); history.pushState({d: 1}, '', '#' + a.dataset.h2); route(); });
  const x = $('notesX'); if (x) x.onclick = () => saveFile('finance-history-360-notes.txt', n.map(([h, v]) => `${v.title}\n${v.text}\n`).join('\n'), 'text/plain'); };

// ---------- product and policy pages ----------
let pageK = 'product';
addView('about', '关于与政策', 'About', 'library');
D_.about = () => {
  const keys = [...Object.keys(PAGES), 'demo', 'licences'], name = k => k === 'demo' ? P('功能演示', 'Feature demo') : k === 'licences' ? P('授权清单', 'Licences') : P(PAGES[k][0], PAGES[k][1]);
  let body_;
  if (pageK === 'demo') body_ = `<div class="tiles">${[['tm', '🕰', '时光机', 'Time Machine', '任选年份', 'Any year'], ['explorer', '📈', '交互图表', 'Explorer', '比较与回撤', 'Compare, drawdown'], ['tools', '🧮', '14个工具', '14 tools', '带公式', 'With formulas'], ['lab', '🔬', '危机实验室', 'Crisis lab', '深读与比较', 'Long reads'], ['net', '🕸', '知识网络', 'Network', '带类型的关系', 'Typed links'], ['present', '📱', '演示模式', 'Present', '9:16', '9:16']].map(t => tile(...t)).join('')}</div>`;
  else if (pageK === 'licences') body_ = table([H('内容', 'Item'), H('授权', 'Licence'), H('位置', 'Where')], LICENCES.map(r => r.map(esc)));
  else body_ = PAGES[pageK][2].map(x => `<p>${H(x[0], x[1])}</p>`).join('')
    + (pageK === 'support' ? `<p><a class="btn" href="https://github.com/yct4792-cpu/finance-history/issues" target="_blank" rel="noopener">GitHub Issues</a></p>` : '')
    + (pageK === 'corrections' || pageK === 'method' ? `<p><button type="button" class="btn" data-go="trust">${esc(P('核实清单与更正记录', 'Register and correction log'))}</button></p>` : '');
  V('about').innerHTML = head('Finance History 360 金融全史 360', 'Finance History 360', TAG[0], TAG[1]) + `<div class="chips" id="pg">${keys.map(k => `<button type="button" class="chip${k === pageK ? ' sel' : ''}" aria-pressed="${k === pageK}" data-pg="${k}">${esc(name(k))}</button>`).join('')}</div><h3>${esc(name(pageK))}</h3>${body_}`;
  $('pg').onclick = e => { const b = e.target.closest('[data-pg]'); if (!b) return; pageK = b.dataset.pg; D_.about(); };
};

// ---------- wiring ----------
const basePaint = paint;
paint = () => { basePaint(); $('htitle').textContent = BRAND(); $('foot').innerHTML = `${esc(P('仅供学习，不构成投资建议。只有标注“已核实”的说法查过来源。', 'Education only, not investment advice. Only statements marked Verified were checked.'))} <button type="button" class="linkbtn" data-go="about">${esc(P('关于、隐私与授权', 'About, privacy and licences'))}</button>`; document.title = 'Finance History 360 · 金融全史 360'; };
const prevShow = show;
show = v => { if (v !== curView) stopPR(); prevShow(v);
  const L = level(); if (L >= 3) V(curView).querySelectorAll('details.srcp').forEach(d => { const s = d.querySelector('summary').textContent; if (/假设|Assumptions/.test(s) || L >= 4) d.open = true; }); };
