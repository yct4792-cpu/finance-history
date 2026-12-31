// ===== V2: verification badges, claim register, bookmarks, recent, settings =====
const SRCMAP = DATA.sources;
const ST_ORDER = ['verified', 'crosschecked', 'estimated', 'disputed', 'pending', 'forecast', 'correction'];
const srcLink = k => { const s = SRCMAP[k]; return `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.publisher + ': ' + s.title)}</a> <span class="small">(${esc(s.kind)})</span>`; };
const claimCard = c => `<div class="claim" id="cl-${c.id}"><div>${badge(c.status)} <span class="small">${esc(c.id)}</span></div><p>${H(c.zh, c.en)}</p><ul class="srcs">${c.sources.map(k => `<li>${srcLink(k)}</li>`).join('')}</ul><p class="small">${esc(P('数据日期', 'Observation'))}${col2()}${esc(c.observed)} · ${esc(P('读取', 'Retrieved'))}${col2()}${esc(c.retrieved)}${c.verified ? ' · ' + esc(P('核对', 'Checked')) + col2() + esc(c.verified) : ''}</p>${c.note ? `<p class="small">${esc(c.note)}</p>` : ''}</div>`;
const byRef = test => DATA.claims.filter(c => c.refs.some(test));
const topicClaims = k => byRef(r => r === 'k:' + k);
const TOPIC_RE = [[/全球金融危机|雷曼/, 'gfc'], [/亚洲金融/, 'afc'], [/日本资产泡沫|日本泡沫/, 'japan'], [/1MDB/, '1mdb']];
const claimsFor = (t, id) => {
  const set = new Set();
  if (t === 'e') { const e = EV[id]; byRef(r => r.startsWith('e:') && e.zh.includes(r.slice(2))).forEach(c => set.add(c)); TOPIC_RE.forEach(([re, k]) => { if (re.test(e.zh)) topicClaims(k).forEach(c => set.add(c)); }); }
  if (t === 'c') { const x = CR[id]; byRef(r => r.startsWith('c:') && x.zh.includes(r.slice(2))).forEach(c => set.add(c)); TOPIC_RE.forEach(([re, k]) => { if (re.test(x.zh)) topicClaims(k).forEach(c => set.add(c)); }); }
  if (t === 'r') { const x = CH[id]; byRef(r => r === 'r:' + x.en).forEach(c => set.add(c)); }
  if (t === 'v' && GV[id].k === 'my') topicClaims('bnm').forEach(c => set.add(c));
  return [...set];
};
const personOf = ref => DATA.persons.find(p => p.refs.includes(ref));
const apptBlock = p => { const list = DATA.appointments.filter(a => a.person === p.id); if (!list.length) return '';
  return `<h3>${esc(S('任职记录', 'Appointments'))} (${list.length})</h3><ul>${list.map(a => `<li>${H(DATA.offices[a.office][0], DATA.offices[a.office][1])} <span class="small">${esc(a.start)} – ${esc(a.end || P('今', 'now'))}</span></li>`).join('')}</ul>`; };

// bookmarks and recently viewed
const jget = k => { try { return JSON.parse(store.get(k)) || []; } catch (e) { return []; } };
const TITLE = () => $('mttl').textContent;
const here = () => location.hash.slice(1);
const isMarked = h => jget('marks').some(m => m.h === h);
onModal = (t, id) => {
  if (t === 'k') return;
  const h = here(), title = TITLE();
  store.set('recent', JSON.stringify([{h, title}, ...jget('recent').filter(x => x.h !== h)].slice(0, 30)));
  const bar = `<div class="mact"><button type="button" class="chip" id="mark" aria-pressed="${isMarked(h)}">${esc(isMarked(h) ? P('★ 已收藏', '★ Saved') : P('☆ 收藏', '☆ Save'))}</button><button type="button" class="chip" id="share">${esc(P('分享链接', 'Share link'))}</button></div><nav class="mcrumbs small">${esc(P(...groupOf(curView).slice(1, 3)))} › ${esc(P(tabInfo(curView)[1], tabInfo(curView)[2]))} › ${esc(title)}</nav>`;
  body.insertAdjacentHTML('afterbegin', bar);
  const claims = claimsFor(t, id), pr = ['m', 'r', 't', 'v'].includes(t) && personOf(`${t}:${id}`);
  let extra = pr ? apptBlock(pr) : '';
  if (['e', 'c', 'r', 'm', 'l', 'i', 'y', 'v', 't', 'w', 'p'].includes(t)) extra += `<section class="verif"><h3>${esc(S('来源与核实', 'Sources and verification'))}</h3>${claims.length ? `<p class="small">${H('只有下列说法查过来源；页面其他文字尚未逐条核实。', 'Only the statements below were checked; the rest of this page is not yet verified line by line.')}</p>${claims.map(claimCard).join('')}` : `<p>${badge('pending')}</p><p class="small">${H('本条尚未逐条核实，请勿当作定论引用。下面的百科链接只供延伸阅读，不算证据。', 'This entry has not been checked line by line; do not quote it as settled. Encyclopedia links are further reading, not evidence.')}</p>`}</section>`;
  const nav = body.querySelector('.links') || body.querySelector('.nav2');
  if (nav) nav.insertAdjacentHTML('beforebegin', extra); else body.insertAdjacentHTML('beforeend', extra);
  $('mark').onclick = () => { const on = isMarked(h); store.set('marks', JSON.stringify(on ? jget('marks').filter(m => m.h !== h) : [{h, title}, ...jget('marks')]));
    $('mark').textContent = on ? P('☆ 收藏', '☆ Save') : P('★ 已收藏', '★ Saved'); $('mark').setAttribute('aria-pressed', !on); if (curView === 'saved') D_.saved(); };
  $('share').onclick = () => { const url = location.href, done = m => { $('share').textContent = m; };
    if (navigator.share) navigator.share({title, url}).catch(() => {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => done(P('链接已复制', 'Link copied')), () => done(url)); else done(url); };
};

// page-level claim blocks
const pageClaims = (view, keys) => { const base = D_[view]; D_[view] = () => { base(); const l = [...new Set(keys.flatMap(topicClaims))]; if (l.length) V(view).insertAdjacentHTML('beforeend', `<details class="srcp verif"><summary>${esc(S('本页已核实的说法', 'Checked statements on this page'))} (${l.length})</summary>${l.map(claimCard).join('')}</details>`); }; };
pageClaims('charts', ['ffr', 'sp', 'gold', 'recession', 'mycpi']);
pageClaims('fed', ['fed', 'ffr']);
pageClaims('system', ['opr', 'bnm']);

addView('trust', '核实与更正', 'Trust', 'library');
let tf = '';
D_.trust = () => {
  const count = s => DATA.claims.filter(c => c.status === s).length;
  const sev = {high: ['高', 'High'], medium: ['中', 'Medium'], low: ['低', 'Low']}, fst = {fixed: ['已修正', 'Fixed'], partial: ['部分处理', 'Partly fixed'], mitigated: ['已缓解', 'Mitigated'], open: ['未解决', 'Open']};
  const series = Object.values(SR);
  V('trust').innerHTML = head('核实、方法与更正', 'Verification, methods and corrections', `数据截至 ${AS_OF}。这里写明哪些查过、哪些还没有。`, `Data to ${AS_OF}. What has been checked and what has not.`)
    + h3('状态标记', 'Status labels') + `<dl class="legend-d">${[['verified', '在官方或一手机构网页上读到。', 'Read on an official or primary institution page.'], ['crosschecked', '两个独立来源一致，或数据集与报道一致。', 'Two sources agree, or a dataset agrees with reporting.'], ['estimated', '推算值。', 'A derived estimate.'], ['disputed', '来源之间有分歧。', 'Sources disagree.'], ['pending', '尚未核实。', 'Not yet checked.'], ['forecast', '对未来的预测，不是事实。', 'A projection, not a fact.'], ['correction', '已知有误，待改。', 'Known to be wrong, awaiting correction.']].map(([k, z, e]) => `<dt>${badge(k)}</dt><dd>${H(z, e)}</dd>`).join('')}</dl>`
    + h3('方法', 'Methods') + `<ul>${[['每条查过的说法有编号、来源、数据日期和读取日期。', 'Each checked statement has an ID, sources, an observation date and a retrieval date.'], ['维基百科、YouTube 不作为数字证据。', 'Wikipedia and YouTube are not used as evidence for figures.'], ['图表数据不插值、不补缺，各图写明年均、月均还是单日。', 'Chart data is never interpolated; each chart says whether it is an annual average, monthly average or single day.'], ['人物用固定编号，同一人多次任职只算一人。', 'People have stable IDs; several appointments count as one person.'], ['大事按内容自动标国家，可能有遗漏。', 'Events are tagged by country from their text and may miss some.']].map(([z, e]) => `<li>${H(z, e)}</li>`).join('')}</ul>`
    + h3('已登记的说法', 'Claim register') + `<div class="chips" id="tf">${[['', P('全部', 'All') + ` (${DATA.claims.length})`], ...['verified', 'crosschecked', 'pending'].map(k => [k, P(...STATUS[k]) + ` (${count(k)})`])].map(([k, l]) => `<button type="button" class="chip${k === tf ? ' sel' : ''}" data-tf="${k}">${esc(l)}</button>`).join('')}</div>`
    + `<details class="srcp"><summary>${esc(S('显示清单', 'Show the list'))}</summary>${DATA.claims.filter(c => !tf || c.status === tf).map(claimCard).join('')}</details>`
    + h3('审查记录', 'Audit register') + table([H('问题', 'Finding'), H('严重度', 'Severity'), H('状态', 'Status'), H('处理', 'Action')], DATA.findings.map(f => [`${esc(f.id)} ${H(f.zh, f.en)}`, esc(S(...sev[f.severity])), esc(S(...fst[f.status])), esc(f.fix)]))
    + `<p><a class="btn" href="audit-register.json" download>${esc(P('下载审查记录（JSON）', 'Download the register (JSON)'))}</a></p>`
    + h3('用词更正记录', 'Wording corrections') + `<details class="srcp"><summary>${esc(S(`共 ${DATA.corrections.length} 处`, `${DATA.corrections.length} changes`))}</summary>${table([H('原文', 'Before'), H('改为', 'After'), H('日期', 'Date')], DATA.corrections.map(c => [esc(c.before), esc(c.after), esc(c.date)]))}</details>`
    + h3('数据授权', 'Data licences') + table([H('数据', 'Series'), H('许可', 'Licence')], series.map(m => [H(m.name[0], m.name[1]), esc(m.licence)]));
  if (tf) V('trust').querySelector('details').open = true;
  $('tf').onclick = e => { const b = e.target.closest('[data-tf]'); if (!b) return; tf = b.dataset.tf; D_.trust(); };
};

addView('saved', '收藏与最近', 'Saved', 'library');
const savedList = (l, empty) => l.length ? `<div class="rlist">${l.map(x => `<a class="row" style="--c:var(--gold)" href="#${esc(x.h)}" data-h="${esc(x.h)}"><span><span class="t">${esc(x.title)}</span></span><span class="y">›</span></a>`).join('')}</div>` : `<p class="small">${esc(empty)}</p>`;
D_.saved = () => {
  V('saved').innerHTML = head('收藏与最近看过', 'Saved and recently viewed', '只保存在这台设备上。', 'Kept only on this device.')
    + h3('收藏', 'Bookmarks') + savedList(jget('marks'), P('还没有收藏。打开任一条目后点“收藏”。', 'Nothing saved yet. Open an entry and tap Save.'))
    + h3('最近看过', 'Recently viewed') + savedList(jget('recent'), P('还没有浏览记录。', 'Nothing viewed yet.'));
  V('saved').querySelectorAll('[data-h]').forEach(a => a.onclick = e => { e.preventDefault(); history.pushState({d: 1}, '', '#' + a.dataset.h); route(); });
};

addView('settings', '设置', 'Settings', 'library');
const KEYS = ['fin-lang', 'fin-mode', 'fin-tab', 'size', 'marks', 'recent', 'path', 'quiz', 'notes', 'level', 'cards', 'passed', 'name'];
D_.settings = () => {
  const size = +(store.get('size') || 0), dark = document.documentElement.classList.contains('dark');
  const opt = (name, list, cur) => `<div class="chips" data-set="${name}">${list.map(([k, l]) => `<button type="button" class="chip${k === cur ? ' sel' : ''}" aria-pressed="${k === cur}" data-v2="${k}">${esc(l)}</button>`).join('')}</div>`;
  V('settings').innerHTML = head('设置', 'Settings')
    + h3('语言', 'Language') + opt('lang', [['zh', '中文'], ['both', '中 + EN'], ['en', 'English']], LANG)
    + h3('主题', 'Theme') + opt('theme', [['light', P('浅色', 'Light')], ['dark', P('深色', 'Dark')]], dark ? 'dark' : 'light')
    + h3('字号', 'Text size') + opt('size', [['0', P('标准', 'Standard')], ['1', P('大', 'Large')], ['2', P('特大', 'Larger')]], String(size))
    + h3('备份', 'Backup') + `<div class="chips"><button type="button" class="chip" id="exp">${esc(P('导出我的收藏和设置', 'Export bookmarks and settings'))}</button><label class="chip">${esc(P('导入备份', 'Import a backup'))}<input type="file" id="imp" accept="application/json" hidden></label><button type="button" class="chip" id="clr">${esc(P('清除浏览记录', 'Clear history'))}</button></div><p class="small" id="bmsg"></p>`;
  V('settings').querySelectorAll('[data-set]').forEach(box => box.onclick = e => { const b = e.target.closest('[data-v2]'); if (!b) return; const v = b.dataset.v2, k = box.dataset.set;
    if (k === 'lang') { LANG = v; store.set('fin-lang', v); } else if (k === 'theme') setTheme(v === 'dark'); else setSize(+v);
    paint(); show('settings'); });
  $('exp').onclick = () => { const out = {app: 'finance-history', version: CONFIG.version, data: Object.fromEntries(KEYS.map(k => [k, store.get(k)]).filter(x => x[1] != null))};
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(out)], {type: 'application/json'})); a.download = `finance-history-${CONFIG.version}-backup.json`; document.body.appendChild(a); a.click(); a.remove(); $('bmsg').textContent = P('已生成备份文件。', 'Backup file created.'); };
  $('imp').onchange = async e => { try { const j = JSON.parse(await e.target.files[0].text()); if (j.app !== 'finance-history') throw 0; for (const k of KEYS) if (typeof j.data[k] === 'string') store.set(k, j.data[k]); location.reload(); } catch (x) { $('bmsg').textContent = P('这不是本应用的备份文件。', 'That is not a backup from this app.'); } };
  $('clr').onclick = () => { store.set('recent', '[]'); $('bmsg').textContent = P('已清除。', 'Cleared.'); };
};
$('setBtn').onclick = () => { if (modal.classList.contains('on')) hideModal(); go('settings'); };
$('savedBtn').onclick = () => { if (modal.classList.contains('on')) hideModal(); go('saved'); };
