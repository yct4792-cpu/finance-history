// ===== V2.5: interactive charts, time machine, tools, crisis lab, central bank lab, Malaysia, learning =====
const C = window.CALC, CURVE = window.CURVE;
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
let CHARTS = [];
const dropCharts = () => { CHARTS.forEach(c => c.dispose()); CHARTS = []; };
const mkChart = (el, opt) => { if (!el || !el.clientWidth) return null; const c = echarts.init(el, null, {renderer: 'svg'}); c.setOption({animation: false, textStyle: {color: css('--ink'), fontFamily: 'Inter, "Noto Sans SC", sans-serif'}, color: [css('--c1'), css('--c2'), css('--c3'), css('--c4')], ...opt}); CHARTS.push(c); return c; };
addEventListener('resize', () => CHARTS.forEach(c => c.resize()));
const axis = extra => ({axisLine: {lineStyle: {color: css('--ink2')}}, axisLabel: {color: css('--ink2')}, splitLine: {lineStyle: {color: css('--line')}}, ...extra});
const M = id => Object.fromEntries(data(id));
const PX = M('us.equity.price'), DIV = M('us.equity.div'), CPIM = M('us.cpi.index'), GOLDMM = M('gold.usd.monthly');
const FX = {MYR: M('fx.usdmyr'), CNY: M('fx.usdcny'), JPY: M('fx.usdjpy')};
const lk = m => Object.keys(m).sort().pop();
const CPIY = (() => { const g = {}; for (const [k, v] of data('us.cpi.index')) (g[k.slice(0, 4)] = g[k.slice(0, 4)] || []).push(v); return Object.fromEntries(Object.entries(g).map(([y, a]) => [y, {v: a.reduce((x, y) => x + y, 0) / a.length, n: a.length}])); })();
const CASH = (() => { let v = 100; const o = {}; for (const [y, r] of data('us.ffr.annual')) for (let m = 1; m <= 12; m++) { o[`${y}-${String(m).padStart(2, '0')}`] = v; v *= Math.pow(1 + r / 100, 1 / 12); } return o; })();
const money = (v, cur = 'USD') => v == null || !isFinite(v) ? '—' : (cur === 'MYR' ? 'RM' : cur === 'USD' ? 'US$' : cur + ' ') + v.toLocaleString('en-US', {maximumFractionDigits: Math.abs(v) < 100 ? 2 : 0});
const p1 = v => v == null || !isFinite(v) ? '—' : (v * 100).toFixed(1) + '%';
const na = () => `<span class="small">${esc(P('无数据', 'not available'))}</span>`;
const srcTag = keys => keys.length ? `<span class="stag">${esc(P('来源', 'Source'))}: ${keys.map((k, i) => `<a href="${esc(SRCMAP[k].url)}" target="_blank" rel="noopener" title="${esc(SRCMAP[k].title)}">${esc(SRCMAP[k].publisher)}${keys.filter(x => SRCMAP[x].publisher === SRCMAP[k].publisher).length > 1 ? ' ' + (keys.slice(0, i + 1).filter(x => SRCMAP[x].publisher === SRCMAP[k].publisher).length) : ''}</a>`).join(' · ')}</span>` : `<span class="bdg bdg-pending">${esc(S('分析·未核实', 'Analysis, not verified'))}</span>`;
const para = ([z, e, k]) => `<p>${H(z, e)}<br>${srcTag(k)}</p>`;
const note = (zh, en) => `<div class="note">${H(zh, en)}</div>`;
const fld = (id, zh, en, value, attrs = 'type="number" inputmode="decimal"') => `<label class="fld"><span>${esc(S(zh, en))}</span><input id="${id}" ${attrs} value="${esc(value)}"></label>`;
const sel = (id, zh, en, opts, value) => `<label class="fld"><span>${esc(S(zh, en))}</span><select id="${id}">${opts.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`;
const chk = (id, zh, en, on) => `<label class="fld ck"><input id="${id}" type="checkbox"${on ? ' checked' : ''}><span>${esc(S(zh, en))}</span></label>`;
const val = id => $(id).type === 'checkbox' ? $(id).checked : $(id).value;
const n_ = id => +$(id).value;
const kpi = list => `<div class="now">${list.map(([z, e, v]) => `<div><span>${H(z, e)}</span><b>${v}</b></div>`).join('')}</div>`;
const assume = list => `<details class="srcp"><summary>${esc(S('假设与局限', 'Assumptions and limits'))}</summary><ul>${list.map(([z, e]) => `<li>${H(z, e)}</li>`).join('')}</ul></details>`;

// ---------- interactive chart explorer ----------
const EX = {ids: ['us.equity.price'], from: '1970', to: '2026', log: true, norm: false, real: false, dd: false, rec: true, ev: true};
const timeOf = k => { const s = String(k); return s.length === 4 ? `${s}-07-01` : s.length === 7 ? `${s}-01` : s; };
const canReal = m => m.currency === 'USD';
const realOf = m => { const d = data(m.id); if (m.frequency === 'annual') { const base = CPIY['2025'].v; return d.filter(x => CPIY[x[0]]).map(([y, v]) => [y, v * base / CPIY[y].v]); } return C.deflate(d, CPIM); };
const exSeries = id => { const m = SR[id]; let d = (EX.real && canReal(m) ? realOf(m) : data(id)).filter(x => +String(x[0]).slice(0, 4) >= +EX.from && +String(x[0]).slice(0, 4) <= +EX.to);
  if (EX.dd) d = C.drawdown(d.filter(x => x[1] > 0)); else if (EX.norm) d = C.rebase(d.filter(x => x[1] !== 0));
  const unit = EX.dd ? '%' : EX.norm ? (isEN() ? 'start = 100' : '起点=100') : m.unit + (EX.real && canReal(m) ? (m.frequency === 'annual' ? ' (2025 $)' : ' (real)') : '');
  return {m, d, unit, name: P(m.name[0], m.name[1])}; };
const drawEx = () => {
  dropCharts(); const list = EX.ids.map(exSeries).filter(s => s.d.length), box = $('exChart');
  if (!list.length) { box.style.height = 'auto'; box.innerHTML = none(); $('exMore').innerHTML = ''; return; }
  const units = [...new Set(list.map(s => s.unit))], gh = 210, top = 60, gap = 62;
  box.innerHTML = ''; box.style.height = top + units.length * (gh + gap) + 34 + 'px';
  const t0 = Math.min(...list.map(s => Date.parse(timeOf(s.d[0][0])))), t1 = Math.max(...list.map(s => Date.parse(timeOf(s.d[s.d.length - 1][0]))));
  const recs = EX.rec ? window.DATAMETA.recessions.filter(r => Date.parse(r[1] + '-28') >= t0 && Date.parse(r[0] + '-01') <= t1).map(r => [{xAxis: r[0] + '-01'}, {xAxis: r[1] + '-28'}]) : [];
  let evs = EX.ev ? EV.filter(e => e.key && e.y >= new Date(t0).getFullYear() && e.y <= new Date(t1).getFullYear() && e.y >= 1871) : [];
  if (evs.length > 9) evs = evs.filter((e, i) => i % Math.ceil(evs.length / 9) === 0);
  const seen = new Set();
  mkChart(box, {
    grid: units.map((u, i) => ({left: 58, right: 14, top: top + i * (gh + gap), height: gh})),
    xAxis: units.map((u, i) => axis({type: 'time', min: t0, max: t1, gridIndex: i, splitLine: {show: false}})),
    yAxis: units.map((u, i) => axis({type: EX.log && !EX.dd && list.filter(s => s.unit === u).every(s => s.d.every(x => x[1] > 0)) && list.filter(s => s.unit === u).some(s => Math.max(...s.d.map(x => x[1])) / Math.min(...s.d.map(x => x[1])) > 10) ? 'log' : 'value', gridIndex: i, name: u, nameGap: 24, scale: true, nameTextStyle: {color: css('--ink2'), align: 'left'}})),
    legend: {top: 0, type: 'scroll', textStyle: {color: css('--ink')}},
    tooltip: {trigger: 'axis', confine: true, axisPointer: {type: 'cross'}, valueFormatter: v => v == null ? '—' : (+v).toLocaleString('en-US', {maximumFractionDigits: 2})},
    axisPointer: {link: [{xAxisIndex: 'all'}]},
    dataZoom: [{type: 'inside', xAxisIndex: units.map((u, i) => i)}, {type: 'slider', xAxisIndex: units.map((u, i) => i), bottom: 6, height: 26}],
    series: list.map(s => { const gi = units.indexOf(s.unit), first = !seen.has(gi); seen.add(gi);
      return {name: s.name, type: 'line', showSymbol: s.d.length < 3, connectNulls: false, xAxisIndex: gi, yAxisIndex: gi, lineStyle: {width: 1.8}, data: s.d.map(x => [timeOf(x[0]), +(+x[1]).toFixed(4)]),
        markArea: first && recs.length ? {silent: true, itemStyle: {color: css('--ink2'), opacity: .12}, data: recs} : undefined,
        markLine: first && evs.length ? {silent: true, symbol: 'none', lineStyle: {color: css('--gold'), type: 'dashed'}, label: {formatter: p => p.data.n, color: css('--ink'), position: 'end'}, data: evs.map((e, i) => ({xAxis: `${e.y}-07-01`, n: i + 1}))} : undefined}; })
  });
  const real = EX.real && list.some(s => !canReal(s.m));
  $('exMore').innerHTML = (real ? note('利率、比率和非美元序列不做通胀调整。', 'Rates, ratios and non-dollar series are not inflation-adjusted.') : '')
    + (evs.length ? `<h3>${esc(S('图上的事件', 'Events marked'))}</h3><div class="chips">${evs.map((e, i) => chip('e', e.i, `${i + 1}. ${esc(evY(e))} ${esc(P(e.zh, e.en))}`)).join('')}</div>` : '')
    + (recs.length ? `<p class="small">${esc(P('灰色区域是NBER认定的美国衰退期。', 'Grey bands are US recessions as dated by the NBER.'))}</p>` : '')
    + srcPanel(EX.ids);
};
addView('explorer', '交互图表', 'Explorer', 'markets');
D_.explorer = () => {
  const years = []; for (let y = 1871; y <= 2026; y++) years.push([y, String(y)]);
  V('explorer').innerHTML = head('交互图表', 'Interactive charts', '最多选4个序列。单位不同的序列分开画，不用双纵轴。双指缩放，长按看数值。', 'Pick up to four series. Different units get separate panels, never a double axis. Pinch to zoom, touch for values.')
    + `<details class="srcp" id="exPick"${innerWidth >= 700 ? ' open' : ''}><summary><span>${esc(P('选择序列', 'Choose series'))}（<span id="exN">${EX.ids.length}</span>/4） ▾</span></summary><div class="chips" id="exIds">${Object.values(SR).filter(m => m.id !== 'us.equity.close').map(m => `<button type="button" class="chip${EX.ids.includes(m.id) ? ' sel' : ''}" aria-pressed="${EX.ids.includes(m.id)}" data-s="${m.id}">${esc(P(m.name[0], m.name[1]))}</button>`).join('')}</div></details>`
    + `<div class="form">${sel('exFrom', '从', 'From', years, EX.from)}${sel('exTo', '到', 'To', years, EX.to)}${chk('exLog', '对数刻度', 'Log scale', EX.log)}${chk('exNorm', '起点=100', 'Rebase to 100', EX.norm)}${chk('exReal', '扣除美国通胀', 'US inflation-adjusted', EX.real)}${chk('exDd', '回撤', 'Drawdown', EX.dd)}${chk('exRec', '衰退阴影', 'Recessions', EX.rec)}${chk('exEv', '事件标记', 'Events', EX.ev)}</div>`
    + `<div class="chips">${[['10', '近10年', '10 years'], ['30', '近30年', '30 years'], ['all', '全部', 'All']].map(([k, z, e]) => `<button type="button" class="chip" data-range="${k}">${esc(P(z, e))}</button>`).join('')}<button type="button" class="chip" id="exFull">${esc(P('全屏', 'Full screen'))}</button><button type="button" class="chip" id="exCsv">${esc(P('导出CSV', 'Export CSV'))}</button></div>`
    + `<div class="chartwrap" id="exWrap"><div id="exChart"></div></div><div id="exMore"></div>`;
  $('exIds').onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const id = b.dataset.s;
    if (EX.ids.includes(id)) EX.ids = EX.ids.filter(x => x !== id); else EX.ids = [...EX.ids, id].slice(-4);
    for (const x of $('exIds').children) { const on = EX.ids.includes(x.dataset.s); x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); } $('exN').textContent = EX.ids.length; drawEx(); };
  for (const [id, k] of [['exFrom', 'from'], ['exTo', 'to'], ['exLog', 'log'], ['exNorm', 'norm'], ['exReal', 'real'], ['exDd', 'dd'], ['exRec', 'rec'], ['exEv', 'ev']]) $(id).onchange = () => { EX[k] = val(id); drawEx(); };
  V('explorer').querySelectorAll('[data-range]').forEach(b => b.onclick = () => { EX.from = b.dataset.range === 'all' ? '1871' : String(2026 - +b.dataset.range); EX.to = '2026'; $('exFrom').value = EX.from; $('exTo').value = EX.to; drawEx(); });
  $('exFull').onclick = () => { const w = $('exWrap'); w.classList.toggle('full'); $('exFull').textContent = w.classList.contains('full') ? P('退出全屏', 'Exit full screen') : P('全屏', 'Full screen');
    if (w.classList.contains('full')) w.prepend($('exFull')); else V('explorer').querySelector('[data-range]').parentNode.insertBefore($('exFull'), $('exCsv')); drawEx(); };
  $('exCsv').onclick = () => { const rows = ['series,date,value,unit']; EX.ids.map(exSeries).forEach(s => s.d.forEach(x => rows.push(`${s.m.id},${x[0]},${x[1]},"${s.unit}"`)));
    saveFile(`finance-history-series.csv`, rows.join('\n') + '\n', 'text/csv'); };
  drawEx();
};
const saveFile = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; document.body.appendChild(a); a.click(); a.remove(); };

// ---------- time machine ----------
const TM = {y: 2008, timer: 0};
const yearAvg = (id, y) => { const m = SR[id]; if (m.frequency === 'annual') { const r = m.data.find(x => +x[0] === y); return r ? {v: r[1], part: false} : null; } const a = m.data.filter(x => +String(x[0]).slice(0, 4) === y); return a.length ? {v: a.reduce((s, x) => s + x[1], 0) / a.length, part: a.length < 12} : null; };
const fmtY = y => y < 0 ? P(`前${-y}年`, `${-y} BC`) : P(`${y}年`, String(y));
const tmRow = (zh, en, id, y, suffix = '', dec = 2) => { const r = yearAvg(id, y); return [zh, en, r ? r.v.toLocaleString('en-US', {maximumFractionDigits: dec}) + suffix + (r.part ? ` <span class="small">${esc(P('（未满一年）', '(part year)'))}</span>` : '') : na()]; };
const drawTM = () => {
  const y = TM.y, d = `${y}-07-01`;
  $('tmYear').textContent = fmtY(y); $('tmRange').value = y;
  const per = perOf(y), chairs = y >= 1914 ? CH.filter(c => c.s.slice(0, 4) <= String(y) && (c.e || AS_OF).slice(0, 4) >= String(y)) : [];
  const tre = TS.filter(t => y >= t.s && y <= (t.e ?? NOW)), gov = GV.filter(g => y >= g.s && y <= (g.e ?? NOW));
  let ev = EV.filter(e => e.y === y), near = false; if (!ev.length) { near = true; const before = EV.filter(e => e.y < y).slice(-2), after = EV.filter(e => e.y > y).slice(0, 2); ev = [...before, ...after]; }
  const cr = CR.filter(c => { const s = String(c.y), m = s.match(/(\d{4}|\d+)(?:[–-](\d+))?/); if (!m) return false; const a = +m[1]; let b = m[2] ? +m[2] : a; if (m[2] && m[2].length === 2) b = Math.floor(a / 100) * 100 + b; return y >= a && y <= b; });
  const rec = window.DATAMETA.recessions.filter(r => +r[0].slice(0, 4) <= y && +r[1].slice(0, 4) >= y);
  const w = DATA.world.find(w => y >= w.s && y < w.e);
  const block = (zh, en, html) => `<div class="card"><b>${H(zh, en)}</b><div>${html || na()}</div></div>`;
  $('tmBody').innerHTML = `<div class="chips">${perChip(per)}</div>`
    + `<div class="def">`
    + block('联储主席', 'Fed chair', y < 1914 ? esc(P('美联储尚未成立', 'The Fed did not exist yet')) : chairs.map(rChip).join(''))
    + block('美国财长与总统', 'US Treasury secretary and president', tre.map(t => chip('t', t.i, `${esc(P(t.zh, t.en))} <span class="small">${esc(t.p)}</span>`)).join(''))
    + block('其他央行掌门', 'Other central bank heads', gov.map(g => chip('v', g.i, `${esc(P(g.zh, g.en))} <span class="small">${esc(P(BK[g.k][0].replace(/（.*/, ''), BK[g.k][1].replace(/ \(.*/, '')))}</span>`)).join(''))
    + block('同时期的中国', 'China then', w ? H(w.zh, w.en) : '')
    + block('金融危机', 'Crises', cr.map(c => chip('c', c.i, esc(P(c.zh, c.en)))).join(''))
    + block('美国衰退', 'US recession', y < 1857 ? '' : rec.length ? rec.map(r => `${esc(r[0])} – ${esc(r[1])}`).join('<br>') : esc(P('这一年没有NBER衰退月份', 'No NBER recession months this year')))
    + `</div>`
    + h3('市场与经济（年均值）', 'Markets and economy (annual averages)')
    + kpi([tmRow(y < 1957 ? '股价指数（重建）' : '标普500', y < 1957 ? 'Stock index (reconstructed)' : 'S&P 500', 'us.equity.price', y), tmRow('金价 美元/盎司', 'Gold $/oz', 'gold.usd.avg', y), tmRow('美国通胀', 'US inflation', 'us.cpi.avg', y, '%'), tmRow('联邦基金利率', 'Fed funds rate', 'us.ffr.annual', y, '%'), tmRow('美国长债收益率', 'US long yield', 'us.long.yield', y, '%'), tmRow('美国实际GDP增长', 'US real GDP growth', 'us.gdp.real', y, '%'), tmRow('美元/令吉', 'USD/MYR', 'fx.usdmyr', y, '', 3), tmRow('马来西亚通胀', 'Malaysia inflation', 'wb.cpi.MYS', y, '%'), tmRow('中国通胀', 'China inflation', 'wb.cpi.CHN', y, '%')])
    + h3(near ? '这一年没有收录大事，显示前后两件' : '这一年的大事', near ? 'No entry for this year; the nearest ones' : 'Events this year')
    + `<div class="etl">${ev.map(evCard).join('')}</div>`
    + (cr.length || ev.some(e => e.my) ? '' : '') ;
};
const setY = y => { y = Math.max(-3000, Math.min(2026, Math.round(y))); if (y === 0) y = TM.y < 0 ? 1 : -1; TM.y = y; drawTM(); };
const stopTM = () => { clearInterval(TM.timer); TM.timer = 0; const b = $('tmPlay'); if (b) b.textContent = P('▶ 播放', '▶ Play'); };
addView('tm', '时光机', 'Time Machine', 'history');
D_.tm = () => {
  stopTM();
  V('tm').innerHTML = head('金融时光机', 'Financial Time Machine', '选一个年份，看那一年的主席、官员、事件、市场和利率。没有数据就写“无数据”。没有公元0年。', 'Pick a year to see who was in charge, what happened and where markets were. Missing data says so. There is no year zero.')
    + `<div class="tm"><div class="tmnow" id="tmYear" aria-live="polite"></div>
<div class="chips">${[[-3000, '古代', 'Ancient'], [1602, '股市诞生', '1602'], [1914, '1914', '1914'], [1929, '1929', '1929'], [1971, '1971', '1971'], [1997, '1997', '1997'], [2008, '2008', '2008'], [2026, '2026', '2026']].map(([y, z, e]) => `<button type="button" class="chip" data-y="${y}">${esc(P(z, e))}</button>`).join('')}</div>
<input id="tmRange" type="range" min="1850" max="2026" aria-label="year">
<div class="chips">${sel('tmScale', '滑杆范围', 'Slider range', [['1850', '1850–2026'], ['1900', '1900–2026'], ['1500', '1500–2026'], ['-3000', P('全部（前3000起）', 'All (from 3000 BC)')]], '1850')}${fld('tmInput', '直接输入年份（公元前用负数）', 'Type a year (negative for BC)', TM.y)}</div>
<div class="chips"><button type="button" class="chip" id="tmPrev">‹ ${esc(P('上一年', 'Year'))}</button><button type="button" class="chip" id="tmPlay">${esc(P('▶ 播放', '▶ Play'))}</button><button type="button" class="chip" id="tmNext">${esc(P('下一年', 'Year'))} ›</button><button type="button" class="chip" id="tmEvP">${esc(P('上一件大事', 'Previous event'))}</button><button type="button" class="chip" id="tmEvN">${esc(P('下一件大事', 'Next event'))}</button></div></div><div id="tmBody"></div>`;
  if (TM.y < 1850) { $('tmRange').min = -3000; $('tmScale').value = '-3000'; }
  $('tmRange').oninput = e => setY(+e.target.value);
  $('tmScale').onchange = e => { $('tmRange').min = e.target.value; setY(Math.max(TM.y, +e.target.value)); };
  $('tmInput').onchange = e => { const v = +e.target.value; if (Number.isFinite(v)) { if (v < +$('tmRange').min) { $('tmRange').min = -3000; $('tmScale').value = '-3000'; } setY(v); } };
  V('tm').querySelectorAll('[data-y]').forEach(b => b.onclick = () => { const y = +b.dataset.y; if (y < +$('tmRange').min) { $('tmRange').min = -3000; $('tmScale').value = '-3000'; } setY(y); });
  $('tmPrev').onclick = () => setY(TM.y - 1 === 0 ? -1 : TM.y - 1); $('tmNext').onclick = () => setY(TM.y + 1 === 0 ? 1 : TM.y + 1);
  $('tmEvP').onclick = () => { const e = EV.filter(e => e.y < TM.y).pop(); if (e) { if (e.y < +$('tmRange').min) $('tmRange').min = -3000; setY(e.y); } };
  $('tmEvN').onclick = () => { const e = EV.find(e => e.y > TM.y); if (e) setY(e.y); };
  $('tmPlay').onclick = () => { if (TM.timer) return stopTM(); $('tmPlay').textContent = P('❚❚ 暂停', '❚❚ Pause'); if (TM.y >= 2026) setY(+$('tmRange').min);
    TM.timer = setInterval(() => { if (curView !== 'tm' || TM.y >= 2026) return stopTM(); setY(TM.y + 1 === 0 ? 1 : TM.y + 1); }, 1400); };
  drawTM();
};

// ---------- tools ----------
const months = m => Object.keys(m).sort();
const monthField = (id, zh, en, v, map) => fld(id, zh, en, v, `type="month" min="${months(map)[0]}" max="${lk(map)}"`);
const out = html => { $('tout').innerHTML = html; };
const bind = fn => { $('tbox').oninput = $('tbox').onchange = () => { dropCharts(); try { fn(); } catch (e) { out(note('输入有误，请检查数值。', 'Check the values entered.')); } }; dropCharts(); fn(); };
const line = (id, series, extra = {}) => mkChart($(id), {grid: {left: 62, right: 12, top: 34, bottom: 28}, legend: {top: 0, textStyle: {color: css('--ink')}}, tooltip: {trigger: 'axis', confine: true, valueFormatter: v => v == null ? '—' : (+v).toLocaleString('en-US', {maximumFractionDigits: 2})}, xAxis: axis({type: 'category', splitLine: {show: false}}), yAxis: axis({type: 'value', scale: true}), series: series.map(s => ({type: 'line', showSymbol: false, ...s})), ...extra});

const investAssets = () => [['tr', P('美股（含股息）', 'US stocks, total return')], ['pr', P('美股（只计价格）', 'US stocks, price only')], ['gold', P('黄金', 'Gold')], ['cash', P('现金（基金利率近似）', 'Cash (fed funds proxy)')]];
const assetMap = a => a === 'gold' ? GOLDMM : a === 'cash' ? CASH : PX;
const TOOLS = {
 invest: ['历史投资计算器', 'Historical investment', () => {
  $('tbox').innerHTML = `<div class="form">${sel('a', '资产', 'Asset', investAssets(), 'tr')}${monthField('f', '开始月份', 'Start month', '2000-01', PX)}${monthField('t', '结束月份', 'End month', '2026-09', PX)}${sel('cur', '货币', 'Currency', [['USD', 'USD'], ['MYR', 'MYR']], 'MYR')}${fld('amt', '一次投入', 'Lump sum', 10000)}${fld('mon', '每月定投', 'Added each month', 0)}${fld('fee', '年费用 %', 'Yearly fee %', 0.2)}${fld('tax', '股息税 %', 'Dividend tax %', 30)}${chk('re', '股息再投资', 'Reinvest dividends', true)}</div>`;
  bind(() => { const a = val('a'), cur = val('cur');
    const r = C.invest(assetMap(a), a === 'tr' ? DIV : null, {from: val('f'), to: val('t'), amount: n_('amt'), monthly: n_('mon'), reinvest: val('re'), fee: n_('fee') / 100, tax: n_('tax') / 100, cpi: cur === 'USD' ? CPIM : null, fx: cur === 'MYR' ? FX.MYR : null});
    if (!r) return out(note('这个范围没有数据。黄金从1960年、现金从1955–2025年、令吉汇率从1971年起。', 'No data for that range. Gold starts 1960, cash covers 1955–2025, the ringgit rate starts 1971.'));
    out(kpi([['期末价值', 'End value', money(r.value, cur)], ['累计投入', 'Paid in', money(r.paid, cur)], ['盈亏', 'Gain or loss', money(r.gain, cur)], ['年化回报', 'Yearly return', p1(r.annual)], ['扣通胀后价值', 'Value after inflation', cur === 'USD' && r.real != null ? money(r.real) : `<span class="small">${esc(S('选美元才能计算', 'choose USD to see this'))}</span>`], ['期间最大回撤', 'Worst fall on the way', p1(r.maxDrawdown)]])
      + `<p class="small">${esc(S(`实际计算区间 ${r.from} 至 ${r.to}，共 ${r.months} 个月`, `Computed ${r.from} to ${r.to}, ${r.months} months`))}</p>`
      + (a === 'tr' && r.missingDividendMonths ? note(`最后 ${r.missingDividendMonths} 个月尚无股息数据，未计入。`, `No dividend data for ${r.missingDividendMonths} of the months; none was counted.`) : '')
      + `<div class="ch" id="tc"></div>`);
    line('tc', [{name: P('价值', 'Value'), data: r.path.map(x => +x[1].toFixed(2))}, {name: P('投入', 'Paid in'), data: r.path.map(x => +x[2].toFixed(2))}], {xAxis: axis({type: 'category', data: r.path.map(x => x[0]), splitLine: {show: false}})});
    $('tout').insertAdjacentHTML('beforeend', assume([['用月平均价格，不是某一天的成交价。', 'Monthly average prices, not a price you could trade at on one day.'], ['1957年前是重建指数，不是标普500。', 'Before 1957 the stock index is a reconstruction, not the S&P 500.'], ['美股数据有幸存者偏差；过去回报不代表将来。', 'US market data carries survivorship bias; past returns do not predict.'], ['令吉按当月平均汇率换算，不含换汇费。扣通胀只提供美元结果。', 'Ringgit uses monthly average rates with no conversion fee. Inflation adjustment is shown for dollars only.'], ['不是个人投资建议。', 'This is not personal investment advice.']]) + srcPanel(a === 'gold' ? ['gold.usd.monthly'] : a === 'cash' ? ['us.ffr.annual'] : ['us.equity.price', 'us.equity.div'])); }); }],
 power: ['购买力', 'Purchasing power', () => { const ys = Object.keys(CPIY).map(y => [y, +y === 2026 ? `2026 (${CPIY[y].n}${P('个月', ' months')})` : y]);
  $('tbox').innerHTML = `<div class="form">${fld('amt', '金额（美元）', 'Amount (US$)', 100)}${sel('f', '从哪一年', 'From year', ys, 1971)}${sel('t', '换算到', 'To year', ys, 2025)}</div>`;
  bind(() => { const r = C.purchasingPower(n_('amt'), CPIY[val('f')].v, CPIY[val('t')].v);
    out(kpi([['相同购买力需要', 'Same buying power needs', money(r.equivalent)], ['物价累计变化', 'Prices changed', p1(r.change)], ['同一笔钱购买力变化', 'Buying power of the same money', p1(-r.lost)]]) + assume([['按美国CPI年均值计算；个人实际通胀可能不同。', 'US CPI annual averages; your own inflation may differ.']]) + srcPanel(['us.cpi.index'])); }); }],
 compound: ['复利', 'Compound interest', () => {
  $('tbox').innerHTML = `<div class="form">${fld('p', '本金', 'Starting sum', 10000)}${fld('c', '每期追加', 'Added each period', 200)}${fld('r', '年利率 %', 'Yearly rate %', 5)}${fld('y', '年数', 'Years', 20)}${sel('n', '每年计息', 'Periods a year', [[1, '1'], [4, '4'], [12, '12']], 12)}</div>`;
  bind(() => { const args = {principal: n_('p'), contribution: n_('c'), rate: n_('r') / 100, years: Math.min(80, n_('y')), perYear: n_('n')}, r = C.compound(args);
    out(kpi([['期末', 'End value', money(r.value, 'MYR')], ['投入', 'Paid in', money(r.paid, 'MYR')], ['利息', 'Interest', money(r.interest, 'MYR')]]) + `<div class="ch" id="tc"></div>`);
    const ys = [...Array(Math.floor(args.years) + 1).keys()];
    line('tc', [{name: P('价值', 'Value'), data: ys.map(y => +C.compound({...args, years: y}).value.toFixed(0))}, {name: P('投入', 'Paid in'), data: ys.map(y => +C.compound({...args, years: y}).paid.toFixed(0))}], {xAxis: axis({type: 'category', data: ys})});
    $('tout').insertAdjacentHTML('beforeend', assume([['公式：本金×(1+r/n)^(nt) + 追加×((1+r/n)^(nt)−1)/(r/n)。', 'Formula: P(1+r/n)^(nt) + C((1+r/n)^(nt) − 1)/(r/n).'], ['假设利率固定、不计税费和通胀。', 'Fixed rate; no tax, fees or inflation.']])); }); }],
 dividend: ['股息再投资', 'Dividend reinvestment', () => {
  $('tbox').innerHTML = `<div class="form">${monthField('f', '开始月份', 'Start month', '1990-01', PX)}${monthField('t', '结束月份', 'End month', '2026-09', PX)}${fld('amt', '投入（美元）', 'Amount (US$)', 10000)}</div>`;
  bind(() => { const o = {from: val('f'), to: val('t'), amount: n_('amt')}, a = C.invest(PX, DIV, {...o, reinvest: true}), b = C.invest(PX, DIV, {...o, reinvest: false}), c = C.invest(PX, null, o);
    if (!a) return out(note('范围无效。', 'Invalid range.'));
    out(kpi([['股息再投资', 'Reinvested', money(a.value)], ['股息拿现金', 'Taken as cash', money(b.value)], ['完全不计股息', 'No dividends', money(c.value)]]) + `<div class="ch" id="tc"></div>`);
    line('tc', [[a, '再投资', 'Reinvested'], [b, '拿现金', 'Cash'], [c, '只计价格', 'Price only']].map(([r, z, e]) => ({name: P(z, e), data: r.path.map(x => +x[1].toFixed(0))})), {xAxis: axis({type: 'category', data: a.path.map(x => x[0])})});
    $('tout').insertAdjacentHTML('beforeend', assume([['不计税费；月均价格。', 'No tax or fees; monthly average prices.']]) + srcPanel(['us.equity.div'])); }); }],
 recession: ['衰退比较', 'Recession comparison', () => { $('tbox').innerHTML = '';
  const rows = window.DATAMETA.recessions.filter(r => r[0] >= '1872').map(r => C.recession(PX, CPIM, r[0], r[1])).filter(Boolean).reverse();
  const mo = v => v == null ? na() : v + P('个月', ' mo');
  out(note('股价跌幅用月均值、只计价格。“收复”指回到之前高点；“实际收复”扣除通胀。GDP和就业的复苏另有定义，这里不计。', 'Stock falls use monthly averages, price only. "Regained" means back to the prior high; "real" adjusts for inflation. GDP and employment recoveries are different measures and are not shown.')
    + table([H('衰退（NBER）', 'Recession (NBER)'), H('时长', 'Length'), H('股价跌幅', 'Stock fall'), H('收复高点', 'Regained'), H('实际收复', 'Real'), H('物价', 'Prices')], rows.map(r => [`${r.peak}<br><span class="small">${r.trough}</span>`, mo(r.months), p1(r.fall), mo(r.recoverMonths), mo(r.recoverRealMonths), r.inflation == null ? na() : p1(r.inflation)])) + srcPanel(['us.equity.price'])); }],
 cbsim: ['当一回央行行长', 'Central bank governor', () => { let s = C.simStart('oil');
  const draw = () => { dropCharts(); $('tbox').innerHTML = `<div class="chips">${[['boom', '需求过热', 'Demand boom'], ['oil', '油价冲击', 'Oil shock'], ['panic', '金融恐慌', 'Financial panic']].map(([k, z, e]) => `<button type="button" class="chip${s.name === k ? ' sel' : ''}" data-sc="${k}">${esc(P(z, e))}</button>`).join('')}</div>`;
    const done = s.t >= 8;
    out(kpi([['季度', 'Quarter', `${s.t} / 8`], ['通胀（目标2%）', 'Inflation (target 2%)', s.pi.toFixed(1) + '%'], ['失业率（自然4.5%）', 'Unemployment (natural 4.5%)', s.u.toFixed(1) + '%'], ['政策利率', 'Policy rate', s.i.toFixed(2) + '%']])
      + (done ? note(`任期结束。偏离得分 ${s.loss.toFixed(1)}（越低越好）。`, `Term over. Loss score ${s.loss.toFixed(1)} (lower is better).`) : `<p class="small">${esc(P('泰勒规则参考值', 'Taylor rule suggests'))}: ${C.taylor(s.pi, s.u).toFixed(2)}%</p>`)
      + `<div class="chips">${done ? '' : [[-.5, '−50'], [-.25, '−25'], [0, P('不变', 'Hold')], [.25, '+25'], [.5, '+50'], [.75, '+75']].map(([v, l]) => `<button type="button" class="chip" data-mv="${v}">${l}</button>`).join('')}<button type="button" class="chip" data-mv="reset">${esc(P('重新开始', 'Restart'))}</button></div><div class="ch" id="tc"></div>`
      + assume([['教学用的简化模型：利率滞后一季影响经济。不是预测，也不是美联储的模型。', "A teaching model with a one-quarter lag. Not a forecast and not the Fed's model."], ['失业率 = 4.5 + 0.75×(上季缺口) + 0.2×(上季实际利率−1) + 冲击。', 'u = 4.5 + 0.75(u−4.5) + 0.2(real rate last quarter − 1) + shock.'], ['通胀 = 上季 + 0.25×(4.5−失业) + 0.1×(2−通胀) − 0.05×(实际利率−1) + 冲击。', 'π = π + 0.25(4.5 − u) + 0.1(2 − π) − 0.05(real rate − 1) + shock.']]));
    line('tc', [['pi', '通胀', 'Inflation'], ['u', '失业率', 'Unemployment'], ['i', '利率', 'Rate']].map(([k, z, e]) => ({name: P(z, e), showSymbol: true, data: s.hist.map(h => +h[k].toFixed(2))})), {xAxis: axis({type: 'category', data: s.hist.map(h => 'Q' + h.t)})}); };
  $('tbox').oninput = $('tbox').onchange = null;
  $('tbox').onclick = e => { const b = e.target.closest('[data-sc]'); if (b) { s = C.simStart(b.dataset.sc); draw(); } };
  $('tout').onclick = e => { const b = e.target.closest('[data-mv]'); if (!b) return; s = b.dataset.mv === 'reset' ? C.simStart(s.name) : C.simStep(s, +b.dataset.mv); draw(); };
  draw(); }],
 bank: ['银行资产负债表', 'Bank balance sheet', () => {
  $('tbox').innerHTML = `<div class="form">${fld('cash', '现金', 'Cash', 10)}${fld('bonds', '债券', 'Bonds', 30)}${fld('loans', '贷款', 'Loans', 60)}${fld('dep', '存款', 'Deposits', 90)}${fld('dur', '债券久期', 'Bond duration', 6)}${fld('rise', '利率上升（百分点）', 'Rate rise (points)', 3)}${fld('wd', '存款流失 %', 'Deposits withdrawn %', 25)}${fld('ll', '贷款损失 %', 'Loan losses %', 1)}${fld('hc', '急售折价 %', 'Fire-sale discount %', 20)}</div>`;
  bind(() => { const r = C.bank({cash: n_('cash'), bonds: n_('bonds'), loans: n_('loans'), deposits: n_('dep'), duration: n_('dur'), rateRise: n_('rise') / 100, withdraw: n_('wd') / 100, loanLoss: n_('ll') / 100, haircut: n_('hc') / 100});
    const f = v => v.toFixed(1);
    out(kpi([['原有资本', 'Capital before', f(r.equity0)], ['账面资本', 'Book capital after', f(r.equityBook)], ['按市价资本', 'Market-value capital', f(r.equityMarket)], ['付不出的钱', 'Cash shortfall', f(r.shortfall)]])
      + note(r.illiquid ? '流动性枯竭：卖掉一切也付不出提款。' : r.insolvent ? '按市价已资不抵债：储户一旦察觉会加速挤提。' : '目前撑得住。试试提高利率或挤提比例。', r.illiquid ? 'Illiquid: it cannot pay withdrawals even after selling everything.' : r.insolvent ? 'Insolvent at market value: depositors who notice will run faster.' : 'It survives. Try a bigger rate rise or run.')
      + table([H('项目', 'Item'), H('之后', 'After')], [[H('现金', 'Cash'), f(r.cash)], [H('债券（市价）', 'Bonds (market value)'), f(r.bonds)], [H('贷款', 'Loans'), f(r.loans)], [H('存款', 'Deposits'), f(r.deposits)], [H('债券浮亏（未卖出）', 'Unrealised bond loss'), f(r.unrealised)], [H('债券实亏', 'Realised bond loss'), f(r.realised)], [H('急售亏损', 'Fire-sale loss'), f(r.fireSaleLoss)], [H('贷款损失', 'Loan loss'), f(r.loanLoss)]])
      + assume([['债券跌幅≈久期×利率变化（不计凸性）。', 'Bond loss ≈ duration × rate change (no convexity).'], ['不含央行紧急贷款和存款保险。', 'No central bank lending or deposit insurance.']])); }); }],
 gov: ['政府借债', 'Government borrowing', () => {
  $('tbox').innerHTML = `<div class="form">${fld('d', '债务/GDP %', 'Debt, % of GDP', 100)}${fld('r', '平均利率 %', 'Average interest rate %', 4)}${fld('g', '名义GDP增长 %', 'Nominal GDP growth %', 4)}${fld('p', '基本盈余 %GDP（赤字用负数）', 'Primary balance % GDP (deficit negative)', -2)}${fld('y', '年数', 'Years', 20)}</div>`;
  bind(() => { const a = {debt: n_('d') / 100, rate: n_('r') / 100, growth: n_('g') / 100, primary: n_('p') / 100, years: Math.min(60, n_('y'))}, path = C.debtPath(a);
    out(kpi([['期末债务/GDP', 'Debt at the end', p1(path[path.length - 1][1])], ['稳住债务所需基本盈余', 'Primary balance that holds debt steady', p1(C.stabilising(a))]]) + `<div class="ch" id="tc"></div>`);
    line('tc', [{name: P('债务/GDP %', 'Debt % GDP'), data: path.map(x => +(x[1] * 100).toFixed(1))}], {xAxis: axis({type: 'category', data: path.map(x => x[0])})});
    $('tout').insertAdjacentHTML('beforeend', assume([['公式：d(t+1)=d(t)×(1+r)/(1+g) − 基本盈余。假设利率和增长固定。', 'd(t+1) = d(t)(1+r)/(1+g) − primary balance, with fixed r and g.']])); }); }],
 bond: ['债券价格与收益率', 'Bond price and yield', () => {
  $('tbox').innerHTML = `<div class="form">${fld('face', '面值', 'Face value', 100)}${fld('c', '票息 %', 'Coupon %', 4)}${fld('y', '市场收益率 %', 'Market yield %', 5)}${fld('n', '剩余年数', 'Years left', 10)}${sel('f', '每年付息', 'Payments a year', [[1, '1'], [2, '2'], [4, '4']], 2)}</div>`;
  bind(() => { const a = {face: n_('face'), coupon: n_('c') / 100, yld: n_('y') / 100, years: Math.min(100, n_('n')), freq: n_('f')}, r = C.bond(a);
    const ys = []; for (let y = 0; y <= 12; y += .5) ys.push(y);
    out(kpi([['价格', 'Price', r.price.toFixed(2)], ['麦考利久期', 'Macaulay duration', r.macaulay.toFixed(2)], ['修正久期', 'Modified duration', r.modified.toFixed(2)], ['收益率+1个百分点后价格', 'Price if yield +1 point', C.bond({...a, yld: a.yld + .01}).price.toFixed(2)]]) + `<div class="ch" id="tc"></div>`);
    line('tc', [{name: P('价格 vs 收益率%', 'Price vs yield %'), data: ys.map(y => +C.bond({...a, yld: y / 100}).price.toFixed(2))}], {xAxis: axis({type: 'category', data: ys})});
    $('tout').insertAdjacentHTML('beforeend', assume([['价格=各期现金流按收益率折现之和；不含应计利息和违约风险。', 'Price is the discounted cash flows; no accrued interest or default risk.']])); }); }],
 fx: ['汇率历史', 'Currency history', () => {
  $('tbox').innerHTML = `<div class="form">${sel('c', '货币', 'Currency', [['MYR', P('令吉', 'Ringgit')], ['CNY', P('人民币', 'Renminbi')], ['JPY', P('日元', 'Yen')]], 'MYR')}${monthField('f', '开始', 'From', '1997-01', FX.MYR)}${monthField('t', '结束', 'To', lk(FX.MYR), FX.MYR)}${fld('amt', '美元金额', 'US dollars', 1000)}</div>`;
  bind(() => { const c = val('c'), m = FX[c], a = m[val('f')], b = m[val('t')]; if (!a || !b) return out(note('这个月份没有数据（令吉和日元从1971年、人民币从1981年起）。', 'No data for that month (MYR and JPY from 1971, CNY from 1981).'));
    const ks = months(m).filter(k => k >= val('f') && k <= val('t'));
    out(kpi([['起始汇率', 'Start rate', a.toFixed(3)], ['结束汇率', 'End rate', b.toFixed(3)], ['当地货币兑美元变化', 'Local currency against the dollar', p1(a / b - 1)], [`US$${n_('amt')} 起`, 'Then', money(n_('amt') * a, c)], [`US$${n_('amt')} 止`, 'Now', money(n_('amt') * b, c)]]) + `<div class="ch" id="tc"></div>` + assume([['月平均汇率，不含买卖价差。', 'Monthly averages, no spread.']]) + srcPanel([`fx.usd${c.toLowerCase()}`]));
    line('tc', [{name: `USD/${c}`, data: ks.map(k => m[k])}], {xAxis: axis({type: 'category', data: ks})}); }); }],
 curve: ['收益率曲线', 'Yield curve', () => { const opts = CURVE.rows.map(r => [r[0], r[0]]).reverse(), at = d => CURVE.rows.find(r => r[0] === d), find = m => (CURVE.rows.find(r => r[0].startsWith(m)) || CURVE.rows[0])[0];
  $('tbox').innerHTML = `<div class="form">${sel('a', '日期A', 'Date A', opts, opts[0][0])}${sel('b', '日期B', 'Date B', opts, find('2023-06'))}</div>`;
  const spread = CURVE.rows.map(r => [r[0].slice(0, 7), r[8] != null && r[1] != null ? +(r[8] - r[1]).toFixed(2) : null]);
  bind(() => { const a = at(val('a')), b = at(val('b')), sp = r => r[8] - r[1];
    out(kpi([['A：10年−3个月', 'A: 10-year minus 3-month', sp(a).toFixed(2)], ['A是否倒挂', 'A inverted?', S(sp(a) < 0 ? '是' : '否', sp(a) < 0 ? 'yes' : 'no')], ['B：10年−3个月', 'B: 10-year minus 3-month', sp(b).toFixed(2)]]) + `<div class="ch" id="tc"></div><h3>${H('10年减3个月利差（月末，1990起）', '10-year minus 3-month spread (month-end, from 1990)')}</h3><div class="ch" id="tc2"></div>`);
    line('tc', [a, b].map(r => ({name: r[0], showSymbol: true, connectNulls: false, data: r.slice(1)})), {xAxis: axis({type: 'category', data: CURVE.maturities})});
    const recs = window.DATAMETA.recessions.filter(r => r[1] >= '1990').map(r => [{xAxis: r[0] < spread[0][0] ? spread[0][0] : r[0]}, {xAxis: r[1]}]);
    line('tc2', [{name: P('利差', 'Spread'), data: spread.map(x => x[1]), markArea: {silent: true, itemStyle: {color: css('--ink2'), opacity: .12}, data: recs}, markLine: {silent: true, symbol: 'none', data: [{yAxis: 0}], label: {show: false}}}], {xAxis: axis({type: 'category', data: spread.map(x => x[0])})});
    $('tout').insertAdjacentHTML('beforeend', `<p class="small">${esc(P(CURVE.method, CURVE.method))} <a href="${esc(CURVE.url)}" target="_blank" rel="noopener">US Treasury via datasets</a> · ${esc(CURVE.licence)}</p>` + assume([['倒挂常出现在衰退之前，但不是必然，也说不准时间。', 'Inversions have often come before recessions, but not always and with no reliable timing.']])); }); }],
 detective: ['危机侦探', 'Crisis detective', () => { $('tbox').innerHTML = ''; let score = 0, round = 0;
  const mask = c => { const t = P(c.a[0], c.a[1]) + ' ' + P(c.a[2], c.a[3]); return t.replace(new RegExp([c.zh, c.en, '郁金香', '[Tt]ulip', '南海', 'South Sea', '亚洲', 'Asian', '比索', 'peso', '科网', 'dot-com', '欧债', '疫情', 'pandemic', '加密', '[Cc]rypto'].join('|'), 'g'), '▢▢'); };
  const ask = () => { const c = CR[Math.floor(Math.random() * CR.length)], others = CR.filter(x => x !== c).sort(() => Math.random() - .5).slice(0, 3), opts = [c, ...others].sort(() => Math.random() - .5);
    out(`<p class="small">${esc(S(`得分 ${score} / ${round}`, `Score ${score} of ${round}`))}</p><div class="card"><b>${H('线索', 'Clues')}</b><p>${esc(mask(c))}</p></div><div class="chips">${opts.map(o => `<button type="button" class="chip" data-g3="${o.i}">${esc(S(o.zh, o.en))}</button>`).join('')}</div><div id="ans" aria-live="polite"></div>`);
    let done = false; $('tout').onclick = e => { if (e.target.closest('#nx')) return ask(); const b = e.target.closest('[data-g3]'); if (!b || done) return; done = true; round++; const ok = +b.dataset.g3 === c.i; if (ok) score++;
      $('ans').innerHTML = note(ok ? '答对了！' : `答案是：${c.zh}（${c.y}）`, ok ? 'Correct!' : `It was: ${c.en} (${c.y})`) + `<div class="chips">${chip('c', c.i, esc(P('读这场危机', 'Read about it')))}<button type="button" class="chip" id="nx">${esc(P('下一题', 'Next'))}</button></div>`; }; };
  ask(); }],
 mortgage: ['房贷', 'Mortgage', () => {
  $('tbox').innerHTML = `<div class="form">${fld('p', '贷款额（RM）', 'Loan (RM)', 500000)}${fld('r', '年利率 %', 'Rate %', 4.2)}${fld('y', '年限', 'Years', 30)}${fld('s', '假设利率上升（百分点）', 'If the rate rises by', 1)}</div>`;
  bind(() => { const a = {principal: n_('p'), rate: n_('r') / 100, years: Math.min(50, n_('y'))}, r = C.mortgage(a), r2 = C.mortgage({...a, rate: a.rate + n_('s') / 100});
    out(kpi([['每月还款', 'Monthly payment', money(r.monthly, 'MYR')], ['利息总额', 'Total interest', money(r.interest, 'MYR')], ['加息后月供', 'Payment after the rise', money(r2.monthly, 'MYR')], ['加息后利息总额', 'Interest after the rise', money(r2.interest, 'MYR')]]) + assume([['等额本息、按月计息；马来西亚浮动房贷实际按银行基准利率调整。不含手续费和保险。', 'Level monthly payments. Malaysian floating loans follow the bank’s base rate. No fees or insurance.']])); }); }],
 retire: ['历史退休模拟', 'Historical retirement', () => {
  $('tbox').innerHTML = `<div class="form">${fld('s', '退休年份', 'Retire in', 1966)}${fld('y', '持续年数', 'Years', 30)}${fld('w', '首年提取率 %', 'First-year withdrawal %', 4)}${fld('f', '年费用 %', 'Yearly fee %', 0.2)}</div>`;
  bind(() => { const a = {start: n_('s'), years: Math.min(50, n_('y')), rate: n_('w') / 100, fee: n_('f') / 100};
    if (a.start < 1913 || a.start > 2025) return out(note('请输入1913到2025之间的年份。', 'Enter a year from 1913 to 2025.'));
    const r = C.retirement(PX, DIV, CPIM, a); let ok = 0, all = 0; for (let y = 1913; y + a.years <= 2026; y++) { const x = C.retirement(PX, DIV, CPIM, {...a, start: y}); if (x.complete) { all++; if (x.survived) ok++; } }
    out(kpi([['这一次', 'This start year', r.survived ? (r.complete ? S('撑过', 'lasted') : S('数据未走完，目前仍有钱', 'still funded, data ends')) : S(`第${r.years + 1}年用完`, `ran out in year ${r.years + 1}`)], ['所有起始年的成功率', 'Success across all start years', all ? `${p1(ok / all)} <span class="small">(${ok}/${all})</span>` : na()], ['期末余额（起始资金=1）', 'End balance (start = 1)', r.end != null ? r.end.toFixed(2) : na()]]) + `<div class="ch" id="tc"></div>`);
    if (r.rows.length) line('tc', [{name: P('余额', 'Balance'), data: r.rows.map(x => +x[1].toFixed(3))}], {xAxis: axis({type: 'category', data: r.rows.map(x => x[0])})});
    $('tout').insertAdjacentHTML('beforeend', assume([['100%美股含股息；每年年初提取，金额随美国通胀增加。', '100% US stocks with dividends; withdrawal at the start of each year, rising with US inflation.'], ['只用美国历史，有幸存者偏差；重叠的时间段并不独立。不是退休建议。', 'US history only, with survivorship bias; overlapping periods are not independent. Not retirement advice.']]) + srcPanel(['us.equity.price'])); }); }]
};
let toolK = 'invest';
addView('tools', '工具', 'Tools', 'markets');
D_.tools = () => {
  V('tools').innerHTML = head('金融工具', 'Tools', '每个工具都写明公式或假设。仅供学习，不是投资建议。', 'Each tool states its formula or assumptions. For learning, not advice.')
    + `<div class="chips" id="tsel">${Object.entries(TOOLS).map(([k, t]) => `<button type="button" class="chip${k === toolK ? ' sel' : ''}" aria-pressed="${k === toolK}" data-tool="${k}">${esc(P(t[0], t[1]))}</button>`).join('')}<button type="button" class="chip" data-go="tm">${esc(P('时光机', 'Time Machine'))}</button></div><h3>${H(TOOLS[toolK][0], TOOLS[toolK][1])}</h3><div id="tbox"></div><div id="tout"></div>`;
  $('tsel').onclick = e => { const b = e.target.closest('[data-tool]'); if (!b) return; toolK = b.dataset.tool; dropCharts(); D_.tools(); };
  TOOLS[toolK][2]();
};

// ---------- crisis lab ----------
let labK = 'afc', cmpSel = ['1997', '2008'].map(x => x === '1997' ? 'afc' : x);
const artChart = a => { const c = a.chart, d = data(c.series).filter(x => x[0] >= c.from && x[0] <= c.to);
  mkChart($('artChart'), {grid: {left: 52, right: 14, top: 40, bottom: 28}, title: {text: P(SR[c.series].name[0], SR[c.series].name[1]), textStyle: {fontSize: 13, color: css('--ink')}}, tooltip: {trigger: 'axis', confine: true}, xAxis: axis({type: 'category', data: d.map(x => x[0])}), yAxis: axis({type: 'value', scale: true}),
    series: [{type: 'line', showSymbol: false, data: d.map(x => x[1]), markLine: {silent: true, symbol: 'none', lineStyle: {color: css('--gold')}, label: {formatter: p => p.data.n, color: css('--ink')}, data: c.marks.map((m, i) => ({xAxis: m[0], n: i + 1}))}}]}); };
const stockOf = x => { if (!x.rec) return na(); const r = C.recession(PX, CPIM, x.rec[0], x.rec[1]); return r && r.fall ? `${p1(r.fall)} · ${r.recoverMonths == null ? P('尚未收复', 'not regained') : P(`${r.recoverMonths}个月收复`, `regained in ${r.recoverMonths} months`)}<br><span class="small">${r.highAt} → ${r.lowAt}</span>` : na(); };
const drawCmp = () => { const l = cmpSel.map(id => CMP.find(x => x.id === id));
  const f = (x, k) => `${H(x.f[k][0], x.f[k][1])}<br>${srcTag(x.f[k][2])}`;
  $('cmpT').innerHTML = l.length < 2 ? note('请至少选两场危机。', 'Pick at least two crises.') : table([H('比较项', 'Measure'), ...l.map(x => H(x.zh, x.en))], [[H('触发点', 'Trigger'), ...l.map(x => f(x, 'trigger'))], [H('脆弱点', 'Weak spots'), ...l.map(x => f(x, 'weak'))], [H('政策应对', 'Policy response'), ...l.map(x => f(x, 'policy'))], [H('要点', 'Note'), ...l.map(x => f(x, 'note'))], [H('美股价格跌幅与收复（月均）', 'US stock fall and recovery (monthly, price only)'), ...l.map(stockOf)]]); };
addView('lab', '危机实验室', 'Crisis lab', 'history');
D_.lab = () => {
  const a = DEEP[labK];
  V('lab').innerHTML = head('危机实验室', 'Crisis lab', '两篇深度文章、因果图和并排比较。每段标明来源；没有来源的是分析。', 'Two long reads, cause-and-effect diagrams and side-by-side comparison. Each paragraph shows its source; unsourced ones are analysis.')
    + chips('labC', Object.entries(DEEP).map(([k, v]) => [k, P(v.zh, v.en)]), labK, 'lab')
    + `<article class="art"><h2>${H(a.zh, a.en)}</h2><p class="small">${esc(a.years)}</p>`
    + h3('因果链', 'Cause and effect') + `<ol class="flow">${a.flow.map(x => `<li>${H(x[0], x[1])}</li>`).join('')}</ol>`
    + h3('图上看', 'On the chart') + `<div class="ch" id="artChart"></div><ol class="small">${a.chart.marks.map(m => `<li>${esc(m[0])} · ${esc(m[1])}</li>`).join('')}</ol>${srcPanel([a.chart.series])}`
    + a.sections.map(([z, e, ps]) => h3(z, e) + ps.map(para).join('')).join('') + `</article>`
    + h3('并排比较（选2–3场）', 'Compare two or three') + `<div class="chips" id="cmpC">${CMP.map(x => `<button type="button" class="chip${cmpSel.includes(x.id) ? ' sel' : ''}" aria-pressed="${cmpSel.includes(x.id)}" data-cmp="${x.id}">${esc(P(x.zh, x.en))}</button>`).join('')}</div><div id="cmpT"></div>`
    + note('“复苏”有多种口径：价格指数收复、含股息收复、扣通胀收复、GDP收复、就业收复。这些时间可以相差很多年。', '"Recovery" can mean the price index, total return, inflation-adjusted, GDP or employment. The dates can differ by many years.')
    + h3('全部危机', 'All crises') + `<div class="chips">${CR.map(c => chip('c', c.i, esc(`${c.y} ${P(c.zh, c.en)}`))).join('')}</div>`;
  $('labC').onclick = e => { const b = e.target.closest('[data-lab]'); if (!b) return; labK = b.dataset.lab; dropCharts(); D_.lab(); };
  $('cmpC').onclick = e => { const b = e.target.closest('[data-cmp]'); if (!b) return; const id = b.dataset.cmp; cmpSel = cmpSel.includes(id) ? cmpSel.filter(x => x !== id) : [...cmpSel, id].slice(-3);
    for (const x of $('cmpC').children) { const on = cmpSel.includes(x.dataset.cmp); x.classList.toggle('sel', on); x.setAttribute('aria-pressed', on); } drawCmp(); };
  drawCmp(); artChart(a);
};

// ---------- central bank lab ----------
const OPS = [['qe', '量化宽松：央行买债', 'QE: buy bonds', {sec: 100, res: 100}], ['qt', '缩表：债券到期不续', 'QT: let bonds run off', {sec: -100, res: -100}], ['loan', '贴现窗口贷款', 'Discount window loan', {loan: 50, res: 50}], ['repo', '回购（放钱）', 'Repo (adds cash)', {loan: 50, res: 50}], ['rrp', '逆回购（收钱）', 'Reverse repo (drains cash)', {res: -50, rrp: 50}], ['cur', '公众提现', 'Public takes out cash', {cur: 20, res: -20}], ['tga', '财政部收税入账', 'Treasury collects taxes', {tga: 40, res: -40}]];
const BS0 = {sec: 1000, loan: 20, res: 500, rrp: 100, cur: 370, tga: 50};
let bs = {...BS0};
const drawBS = () => { const tc = (title, rows) => `<div class="card"><b>${title}</b>${rows.map(([z, e, k]) => `<p class="tline"><span>${H(z, e)}</span><span>${bs[k]}</span></p>`).join('')}<p class="tline"><strong>${esc(P('合计', 'Total'))}</strong><strong>${rows.reduce((s, r) => s + bs[r[2]], 0)}</strong></p></div>`;
  $('bsT').innerHTML = `<div class="def">${tc(H('资产', 'Assets'), [['持有证券', 'Securities held', 'sec'], ['贷款与回购', 'Loans and repos', 'loan']])}${tc(H('负债与资本', 'Liabilities'), [['银行准备金', 'Bank reserves', 'res'], ['逆回购', 'Reverse repos', 'rrp'], ['流通现金', 'Currency', 'cur'], ['财政部账户', 'Treasury account', 'tga']])}</div>`; };
addView('fedlab', '央行实验室', 'Central bank lab', 'systemg');
D_.fedlab = () => {
  bs = {...BS0};
  V('fedlab').innerHTML = head('央行实验室', 'Central bank lab', '动手看一看央行的每个操作怎样改变资产负债表，再比较各国央行。', 'See how each operation moves the balance sheet, then compare central banks.')
    + h3('资产负债表（示意数字）', 'Balance sheet (illustrative numbers)') + `<div class="chips" id="ops">${OPS.map(o => `<button type="button" class="chip" data-op="${o[0]}">${esc(P(o[1], o[2]))}</button>`).join('')}<button type="button" class="chip" data-op="reset">${esc(P('复原', 'Reset'))}</button></div><p class="small" id="opMsg" aria-live="polite"></p><div id="bsT"></div>`
    + h3('利率是怎么“管住”的', 'How the rate is kept in range') + cards([
      [['Target range', '目标区间'], ['The range the FOMC announces; now 4.00–4.25%.', 'FOMC公布的区间，现为4.00–4.25%。']],
      [['Effective federal funds rate (EFFR)', '联邦基金有效利率'], ['The median rate banks actually trade at overnight.', '银行实际隔夜拆借利率的中位数。']],
      [['Interest on reserve balances (IORB)', '准备金利率'], ['What the Fed pays banks on reserves; the main steering tool.', '联储付给银行准备金的利息，是主要调节工具。']],
      [['Overnight reverse repo (ON RRP)', '隔夜逆回购'], ['A floor: money funds can lend to the Fed at this rate.', '下限工具：货币基金可按此利率把钱借给联储。']],
      [['Discount window and standing repo', '贴现窗口与常备回购'], ['A ceiling: banks can borrow from the Fed.', '上限工具：银行可向联储借钱。']]])
    + `<p class="small">${badge('pending')} ${H('以上为一般原理说明；目标区间数字已核实。', 'General explanation; only the target range figure is checked.')}</p>`
    + h3('传导与时滞', 'Transmission and lags') + `<ol class="flow">${[['政策利率', 'Policy rate'], ['市场利率与资产价格', 'Market rates and asset prices'], ['借贷、消费、投资', 'Borrowing, spending, investment'], ['就业与产出', 'Jobs and output'], ['通胀（常滞后一年以上）', 'Inflation (often a year or more later)']].map(x => `<li>${H(...x)}</li>`).join('')}</ol>`
    + h3('货币政策与财政政策', 'Monetary versus fiscal policy') + table([H('', ''), H('货币政策', 'Monetary'), H('财政政策', 'Fiscal')], [[H('谁决定', 'Who decides'), H('中央银行', 'Central bank'), H('政府与国会', 'Government and legislature')], [H('工具', 'Tools'), H('利率、资产买卖、流动性', 'Rates, asset purchases, liquidity'), H('税收、开支、借债', 'Taxes, spending, borrowing')], [H('速度', 'Speed'), H('决定快、见效慢', 'Quick to decide, slow to work'), H('立法慢、可直达', 'Slow to pass, can be direct')]])
    + h3('各国央行比较', 'Central banks compared') + table([H('央行', 'Central bank'), H('主要目标', 'Main goal'), H('主要工具', 'Main tool'), H('状态', 'Status')], [
      ['Federal Reserve', H('充分就业与物价稳定', 'Maximum employment and stable prices'), H('联邦基金目标区间', 'Fed funds target range'), 'pending'], ['ECB', H('物价稳定（中期2%）', 'Price stability, 2% medium term'), H('存款便利利率', 'Deposit facility rate'), 'pending'], ['Bank of England', H('2%通胀目标', '2% inflation target'), 'Bank Rate', 'pending'], ['Bank of Japan', H('2%物价目标', '2% price target'), H('隔夜拆借利率', 'Overnight call rate'), 'pending'], ["People's Bank of China", H('币值稳定并促进经济增长', 'Currency stability and growth'), H('政策利率、LPR、存款准备金率', 'Policy rates, LPR, reserve ratio'), 'pending'], ['Bank Negara Malaysia', H('货币与金融稳定', 'Monetary and financial stability'), H('隔夜政策利率（OPR）', 'Overnight Policy Rate'), 'pending'], ['MAS (Singapore)', H('中期物价稳定', 'Medium-term price stability'), H('汇率政策区间，而非利率', 'The exchange rate band, not an interest rate'), 'pending']].map(r => [r[0], r[1], r[2], badge(r[3])]))
    + h3('政策情景', 'Policy scenarios') + `<p><button type="button" class="btn pri" id="toSim">${esc(P('当一回央行行长', 'Run the central bank'))}</button> <button type="button" class="btn" data-go="fed">${esc(P('美联储结构与历史', 'Structure and history of the Fed'))}</button></p>`;
  $('ops').onclick = e => { const b = e.target.closest('[data-op]'); if (!b) return; if (b.dataset.op === 'reset') { bs = {...BS0}; $('opMsg').textContent = ''; } else { const o = OPS.find(x => x[0] === b.dataset.op); for (const [k, v] of Object.entries(o[3])) bs[k] += v;
      $('opMsg').textContent = P(o[1], o[2]) + col2() + Object.entries(o[3]).map(([k, v]) => `${{sec: P('证券', 'securities'), loan: P('贷款', 'loans'), res: P('准备金', 'reserves'), rrp: P('逆回购', 'reverse repos'), cur: P('现金', 'currency'), tga: P('财政部账户', 'Treasury account')}[k]} ${v > 0 ? '+' : ''}${v}`).join(', '); } drawBS(); };
  $('toSim').onclick = () => { toolK = 'cbsim'; go('tools'); };
  drawBS();
};

// ---------- Malaysia ----------
let myM = 'cpi';
const drawMY = () => { dropCharts(); const cc = [['MYS', '马来西亚', 'Malaysia'], ['SGP', '新加坡', 'Singapore'], ['IDN', '印尼', 'Indonesia'], ['THA', '泰国', 'Thailand'], ['CHN', '中国', 'China'], ['USA', '美国', 'US']];
  const years = []; for (let y = 1980; y <= 2025; y++) years.push(y);
  line('myC', cc.map(([c, z, e]) => { const m = M(`wb.${myM}.${c}`); return {name: P(z, e), connectNulls: false, lineStyle: {width: c === 'MYS' ? 3 : 1.2}, data: years.map(y => m[y] ?? null)}; }), {color: [css('--c1'), css('--c2'), css('--c3'), css('--c4'), '#b91c1c', css('--ink2')], grid: {left: 58, right: 12, top: 60, bottom: 28}, xAxis: axis({type: 'category', data: years}), yAxis: axis({type: myM === 'gdp' ? 'log' : 'value', min: myM === 'cpi' ? -5 : undefined, max: myM === 'cpi' ? 20 : undefined})}); };
addView('mybook', '马来西亚', 'Malaysia', 'history');
D_.mybook = () => {
  const gov = DATA.appointments.filter(a => a.office === 'my').map(a => [DATA.persons.find(p => p.id === a.person), a]);
  V('mybook').innerHTML = head('马来西亚金融史 360', 'Malaysian Financial History 360', '货币、央行、储蓄机构、伊斯兰金融、危机与改革。有来源的条目会标出；其余尚未核实。', 'Money, the central bank, savings institutions, Islamic finance, crises and reform. Sourced items are marked; the rest are not yet verified.')
    + h3('主题', 'Topics') + `<div class="def">${MYTOPICS.map(t => `<div class="card"><b>${H(t[0], t[1])}</b><p>${H(t[2], t[3])}</p>${srcTag(t[4])}</div>`).join('')}</div>`
    + h3('时间线', 'Timeline') + `<div class="tl">${MYT.map(x => `<div class="it"><b>${x[0]}</b><div>${H(x[1], x[2])}<br>${srcTag(x[3])}</div></div>`).join('')}</div>`
    + h3('国家银行历任总裁', 'Bank Negara governors') + table([H('总裁', 'Governor'), H('就任', 'From'), H('卸任', 'To')], gov.map(([p, a]) => [H(p.zh, p.en), esc(a.start), esc(a.end || P('今', 'now'))])) + `<p>${srcTag(['bnm_gov'])}</p><p class="small">${H('名单中最后一位的任期未在所读页面上核对。', "The latest governor's term is not on the page that was read.")}</p>`
    + h3('1MDB：指控、定罪与上诉', '1MDB: charges, convictions and appeals') + note('指控不等于定罪；上诉期间的定罪不是终局。', 'A charge is not a conviction, and a conviction under appeal is not final.') + `<div class="tl">${MDB.map(m => `<div class="it"><b>${esc(S(...MDBK[m[0]]))}</b><div>${H(m[1], m[2])}<br>${srcTag(m[3])}</div></div>`).join('')}</div>`
    + h3('与邻国和大国比较', 'Compared with neighbours and the big economies') + chips('myM', [['cpi', P('通胀 %', 'Inflation %')], ['gdp', P('名义GDP（十亿美元，对数）', 'GDP, US$ bn (log)')]], myM, 'mym') + `<div class="ch tall" id="myC"></div><p class="small">${H('通胀图纵轴限在−5%至20%，个别年份超出。', 'The inflation axis is limited to −5% to 20%; a few years lie outside.')}</p>` + srcPanel(['wb.cpi.MYS', 'wb.gdp.MYS'])
    + h3('收录的马来西亚大事', 'Malaysia events in the database') + `<div class="chips">${EV.filter(e => e.my).map(eChip).join('')}</div>`;
  $('myM').onclick = e => { const b = e.target.closest('[data-mym]'); if (!b) return; myM = b.dataset.mym; for (const x of $('myM').children) x.classList.toggle('sel', x === b); drawMY(); };
  drawMY();
};

// ---------- learning ----------
const pathDone = () => { try { return JSON.parse(store.get('path')) || {}; } catch (e) { return {}; } };
const quizLog = () => { try { return JSON.parse(store.get('quiz')) || {n: 0, ok: 0, best: 0}; } catch (e) { return {n: 0, ok: 0, best: 0}; } };
let QZ = null;
const makeQuiz = () => { const sh = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const concept = sh(QUIZ).slice(0, 7).map(q => ({q: [q[0], q[1]], o: q[2].map(x => x.split('|')), a: q[3], why: [q[4], q[5]]}));
  const dated = sh(EV.filter(e => e.y >= 1600)).slice(0, 3).map(e => { const ys = sh([e.y, e.y - 7, e.y + 11, e.y - 23].map(y => y > 2026 ? y - 40 : y)); return {q: [`“${e.zh}”发生在哪一年？`, `In which year: "${e.en}"?`], o: ys.map(y => [String(y), String(y)]), a: ys.indexOf(e.y), why: [e.dz, e.de], ev: e.i}; });
  return {list: sh([...concept, ...dated]), i: 0, ok: 0, picked: null}; };
const drawQuiz = () => { const box = $('quizBox'); if (!QZ) { box.innerHTML = `<button type="button" class="btn pri" data-q="start">${esc(P('开始10题测验', 'Start a 10-question quiz'))}</button>`; return; }
  if (QZ.i >= QZ.list.length) { box.innerHTML = note(`得分 ${QZ.ok} / ${QZ.list.length}`, `Score ${QZ.ok} of ${QZ.list.length}`) + `<button type="button" class="btn" data-q="start">${esc(P('再来一次', 'Again'))}</button>`; return; }
  const q = QZ.list[QZ.i], done = QZ.picked != null;
  box.innerHTML = `<p class="small">${QZ.i + 1} / ${QZ.list.length}</p><div class="card"><b>${H(q.q[0], q.q[1])}</b></div><div class="qopts">${q.o.map((o, i) => `<button type="button" class="row${done ? (i === q.a ? ' right' : i === QZ.picked ? ' wrong' : '') : ''}" data-q="${i}"${done ? ' disabled' : ''}><span>${esc(S(o[0], o[1]))}</span></button>`).join('')}</div>`
    + (done ? note(q.why[0], q.why[1]) + `<div class="chips">${q.ev != null ? chip('e', q.ev, esc(P('看条目', 'Open the entry'))) : ''}<button type="button" class="chip" data-q="next">${esc(P('下一题', 'Next'))}</button></div>` : ''); };
let card = null, flip = false;
const drawCard = () => { if (!card) card = TERMS[Math.floor(Math.random() * TERMS.length)];
  $('cardBox').innerHTML = `<button type="button" class="flash" data-fc="flip">${flip ? H(card.dz, card.de) : `<b>${H(card.zh, card.en)}</b><span class="small">${esc(P('点一下看解释', 'Tap to see the meaning'))}</span>`}</button><div class="chips"><button type="button" class="chip" data-fc="next">${esc(P('下一张', 'Next card'))}</button></div>`; };
addView('learn', '学习', 'Learn', 'library');
D_.learn = () => {
  const done = pathDone(), log = quizLog();
  V('learn').innerHTML = head('学习中心', 'Learning', '学习路线、测验和术语卡。进度只保存在这台设备。', 'Paths, quizzes and flashcards. Progress stays on this device.')
    + h3('我的进度', 'My progress') + kpi([['路线步骤', 'Path steps', `${Object.keys(done).length} / ${PATHS.reduce((s, p) => s + p.steps.length, 0)}`], ['答过的题', 'Questions answered', String(log.n)], ['答对率', 'Correct', log.n ? p1(log.ok / log.n) : na()]])
    + h3('学习路线', 'Paths') + PATHS.map(p => `<div class="card path"><b>${H(p.zh, p.en)}</b>${p.steps.map((st, i) => { const k = `${p.id}.${i}`; return `<div class="pstep"><label><input type="checkbox" data-pk="${k}"${done[k] ? ' checked' : ''}><span>${H(st[1], st[2])}</span></label><button type="button" class="chip" data-go="${st[0]}" aria-label="open">›</button></div>`; }).join('')}</div>`).join('')
    + h3('测验', 'Quiz') + `<div id="quizBox"></div>` + h3('术语卡', 'Flashcards') + `<div id="cardBox"></div>`;
  V('learn').querySelectorAll('[data-pk]').forEach(c => c.onchange = () => { const d = pathDone(); if (c.checked) d[c.dataset.pk] = 1; else delete d[c.dataset.pk]; store.set('path', JSON.stringify(d)); D_.learn(); });
  $('quizBox').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; const k = b.dataset.q;
    if (k === 'start') QZ = makeQuiz(); else if (k === 'next') { QZ.i++; QZ.picked = null; } else if (QZ.picked == null) { QZ.picked = +k; const ok = QZ.picked === QZ.list[QZ.i].a; if (ok) QZ.ok++; const l = quizLog(); l.n++; if (ok) l.ok++; store.set('quiz', JSON.stringify(l)); } drawQuiz(); };
  $('cardBox').onclick = e => { const b = e.target.closest('[data-fc]'); if (!b) return; if (b.dataset.fc === 'next') { card = null; flip = false; } else flip = !flip; drawCard(); };
  drawQuiz(); drawCard();
};

// ---------- home flagships and navigation order ----------
extraHome = () => h3('五大互动体验', 'Five flagship experiences') + `<div class="tiles flag">${[['tm', '🕰', '金融时光机', 'Time Machine', '任选一年', 'Pick any year'], ['lab:afc', '🌏', '1997亚洲金融危机', '1997 Asian crisis', '深读与图表', 'Long read and charts'], ['lab:gfc', '🏚', '2008金融危机', '2008 crisis', '深读与比较', 'Long read and compare'], ['tools:cbsim', '🏛', '美联储模拟器', 'Fed simulator', '你来定利率', 'You set the rate'], ['tools:invest', '💹', '历史投资计算器', 'Investment calculator', '如果当年买了', 'What if you had bought']].map(t => `<button type="button" class="tile" data-flag="${t[0]}"><i aria-hidden="true">${t[1]}</i><b>${esc(S(t[2], t[3]))}</b><span>${esc(P(t[4], t[5]))}</span></button>`).join('')}</div>`;
document.addEventListener('click', e => { const f = e.target.closest('[data-flag]'); if (!f) return; const [v, k] = f.dataset.flag.split(':'); if (k) { if (v === 'lab') labK = k; else toolK = k; } go(v); });
// put the new screens near the front of their group
const front = (gid, ids) => { const g = GROUPS.find(x => x[0] === gid); g[3] = [...ids, ...g[3].filter(v => !ids.includes(v))]; };
front('history', ['timeline', 'tm', 'lab', 'mybook']); front('markets', ['charts', 'explorer', 'tools']); front('systemg', ['fed', 'fedlab']); front('library', ['learn']);
// charts live outside the DOM tree of a view, so drop them when leaving, and redraw on theme change
const baseShow = show;
show = v => { if (v !== curView) { dropCharts(); stopTM(); } $('tbox') && ($('tbox').onclick = null); baseShow(v); };
$('themeBtn').onclick = () => { setTheme(!document.documentElement.classList.contains('dark')); if (['explorer', 'tools', 'lab', 'mybook'].includes(curView)) { dropCharts(); show(curView); } };
