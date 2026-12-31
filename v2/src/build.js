// Rebuild: node src/build.js [datasets-dir] [usa-history-dir]   (writes data.js and sw.js in the repo root)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const SRC = __dirname, ROOT = path.join(SRC, '..'), TXT = path.join(SRC, 'txt');
const read = f => fs.readFileSync(f, 'utf8');
const rows = n => read(path.join(TXT, n + '.txt')).split('\n').filter(l => l && l[0] !== '#').map(l => l.split('|'));
const D = new Function(['history.js', 'fed.js', 'system.js'].map(f => read(path.join(SRC, f))).join('\n') + ';return D')();

// old-style series.json (kept for the V1 build path; V2 charts use data-series.js)
// market series: rebuilt from the public datasets when a folder is given, else reused from series.json
const sf = path.join(SRC, 'series.json');
if (process.argv[2]) {
  const ds = process.argv[2], csv = f => read(path.join(ds, f)).trim().split('\n').slice(1).map(l => l.split(','));
  const last = (arr, col) => { const m = {}; for (const r of arr) { const v = parseFloat(r[col]); if (!isNaN(v)) m[r[0].slice(0, 4)] = [v, r[0].slice(0, 7)]; } return m; };
  const cpi = last(csv('cpi-us/data/cpiai.csv'), 1), sp = last(csv('s-and-p-500/data/data.csv'), 1), ly = last(csv('s-and-p-500/data/data.csv'), 5);
  const gold = last(csv('gold-prices/data/annual.csv'), 1), gm = last(csv('gold-prices/data/monthly.csv'), 1);
  for (const y in gm) if (!gold[y]) gold[y] = gm[y];
  const out = {cpi: [], sp: [], ly: [], gold: []};
  for (const y of Object.keys(cpi)) if (cpi[y - 1]) out.cpi.push([+y, +((cpi[y][0] / cpi[y - 1][0] - 1) * 100).toFixed(1)]);
  for (const [k, m] of [['sp', sp], ['ly', ly], ['gold', gold]]) for (const y of Object.keys(m)) out[k].push([+y, +m[y][0].toFixed(2)]);
  out.asof = {cpi: cpi['2026'][1], sp: sp['2026'][1], gold: gm['2026'] ? gm['2026'][1] : null};
  fs.writeFileSync(sf, JSON.stringify(out));
}
const series = JSON.parse(read(sf));
// US state names for the district map
const sfile = path.join(SRC, 'states.json');
if (process.argv[3]) {
  const S = new Function('window', read(path.join(process.argv[3], 'data-states.js')) + ';return window.STATES')({});
  fs.writeFileSync(sfile, JSON.stringify(Object.fromEntries(S.map(s => [s[0], [s[1], s[2], s[3]]]))));
}
const states = JSON.parse(read(sfile));

const P = rows('periods').map(r => ({id: r[0], g: r[1], s: +r[2], e: r[3] === '_' ? null : +r[3], zh: r[4], en: r[5], cz: r[6], ce: r[7], fz: r[8], fe: r[9], dz: r[10], de: r[11], hz: r[12].split(';'), he: r[13].split(';')}));
const groups = D.eras.map((e, i) => ({id: e[0], zh: e[2][1], en: e[2][0], c: ['#8a5a2b', '#7c3aed', '#0f766e', '#a16207', '#b91c1c', '#1d4ed8', '#0369a1', '#4d7c0f', '#14532d'][i]}));
groups.push({id: 'money', zh: '并存的货币制度', en: 'Money systems', c: '#57534e'});

// events: the earlier guide's events plus the new list
const CODES = {anc: 'brmmmmc', med: 'bbmsmcbt', early: 'msbcffcrs', gold: 'mbbrcscf', war: 'mcccmrrm', bw: 'mcftt', float: 'mscsfmcrcccrc', qe: 'cftrcfccc', now: 'fcsrmcff'};
const yr = s => { const m = s.match(/\d{3,4}|\d+/g); if (/BC/.test(s)) return -(+m[0]); if (/^AD/.test(s)) return +m[0]; const y = m.filter(x => +x > 200); return +(y.length ? y[0] : m[0]); };
const ev = [];
for (const e of D.eras) {
  if (e[3].length !== CODES[e[0]].length) throw new Error('codes ' + e[0] + ' ' + e[3].length);
  e[3].forEach((x, i) => { const zh = x[1][1]; ev.push({y: yr(x[0]), ys: x[0], c: CODES[e[0]][i], zh, en: x[1][0], dz: x[2][1], de: x[2][0], key: x[3] ? 1 : 0, cn: /商代|秦|汉五铢|飞钱|交子|纸钞|法币|金圆券|中国/.test(zh) ? 1 : 0, my: 0}); });
}
for (const r of rows('events')) ev.push({y: +r[0], c: r[1], zh: r[2], dz: r[3], en: r[4], de: r[5], cn: r[6] === 'cn' ? 1 : 0, my: r[6] === 'my' ? 1 : 0});
ev.sort((a, b) => a.y - b.y);

const chairs = rows('chairs').map(r => ({n: +r[0], zh: r[1], en: r[2], b: +r[3], d: r[4] === '_' ? null : +r[4], s: r[5], e: r[6] === '_' ? null : r[6], pz: r[7], pe: r[8], bz: r[9], be: r[10], nz: r[11], ne: r[12]}));
const people = rows('people').map(r => ({c: r[0], zh: r[1], en: r[2], b: r[3], d: r[4], nz: r[5], ne: r[6]}));
const laws = rows('laws').map(r => ({k: r[0], y: +r[1], zh: r[2], en: r[3], dz: r[4], de: r[5]}));
const inst = rows('inst').map(r => ({k: r[0], y: +r[1], zh: r[2], en: r[3], cz: r[4], ce: r[5], dz: r[6], de: r[7]}));
const crises = rows('crises').map(r => ({y: r[0], zh: r[1], en: r[2], a: [r[3], r[4], r[5], r[6], r[7], r[8], r[9], r[10]]}));
for (const c of D.crises) crises.push({y: c[0], zh: c[1][1], en: c[1][0], a: [2, 3, 4, 5].flatMap(i => [c[i][1], c[i][0]])});
crises.sort((a, b) => parseInt(a.y) - parseInt(b.y));
const stories = rows('stories').map(r => ({y: r[0], zh: r[1], en: r[2], dz: r[3], de: r[4]}));
for (const s of D.stories) stories.push({y: s[0], zh: s[1][1], en: s[1][0], dz: s[2][1], de: s[2][0]});
stories.sort((a, b) => yr(String(a.y)) - yr(String(b.y)));
const terms = rows('terms').map(r => ({g: r[0], zh: r[1], en: r[2], dz: r[3], de: r[4]}));
const treasury = rows('treasury').map(r => ({zh: r[0], en: r[1], s: +r[2], e: r[3] === '_' ? null : +r[3], p: r[4]}));
const governors = rows('governors').map(r => ({k: r[0], zh: r[1], en: r[2], s: +r[3], e: r[4] === '_' ? null : +r[4]}));
const rel = rows('rel'), world = rows('world').map(r => ({s: +r[0], e: +r[1], zh: r[2], en: r[3]}));
const places = rows('places').map(r => ({ozh: r[0], oen: r[1], zh: r[2], en: r[3], lat: +r[4], lon: +r[5], dz: r[6], de: r[7]}));
// check that every relationship name resolves
const names = new Set([...people, ...chairs, ...governors, ...treasury].map(x => x.zh));
const missing = rel.flatMap(r => [r[0], r[1]]).filter(n => !names.has(n));
if (missing.length) throw new Error('unknown names in rel.txt: ' + [...new Set(missing)].join(' '));
delete D.eras; delete D.crises; delete D.stories;
const DATA = {groups, periods: P, events: ev, chairs, people, laws, inst, crises, stories, terms, treasury, governors, rel, world, places, series, states, land: read(path.join(SRC, 'land.txt')).trim(), G: D};
require('./editorial.js')(DATA);
fs.writeFileSync(path.join(ROOT, 'data.js'), 'const DATA=' + JSON.stringify(DATA) + ';\n');
fs.writeFileSync(path.join(ROOT, 'audit-register.json'), JSON.stringify({version: 'V2.0', coverage: '2026-12-30', findings: DATA.findings, claims: DATA.claims, sources: DATA.sources, corrections: DATA.corrections}, null, 1) + '\n');
const CONFIG = new Function('window', read(path.join(ROOT, 'config.js')) + ';return window.CONFIG')({});
const h = crypto.createHash('sha1'); for (const f of CONFIG.files) h.update(fs.readFileSync(path.join(ROOT, f)));
fs.writeFileSync(path.join(ROOT, 'sw.js'), `// ${CONFIG.label}: caches only its own files and only ever deletes its own old caches
const P="${CONFIG.cache}-",C=P+"${h.digest('hex').slice(0, 8)}",F=${JSON.stringify(['./', ...CONFIG.files])};
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
e.respondWith(fetch(e.request).then(r=>{const k=r.clone();if(r.ok)caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==="navigate"?c.match("index.html"):Response.error())))));});
`);
console.log('events', ev.length, 'chairs', chairs.length, 'people', people.length, 'laws', laws.length, 'inst', inst.length, 'crises', crises.length, 'stories', stories.length, 'terms', terms.length, 'treasury', treasury.length, 'governors', governors.length, 'rel', rel.length);
