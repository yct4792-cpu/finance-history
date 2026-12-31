// Data consistency tests. Usage: node tests/data.test.js   (from the version folder)
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const DATA = new Function(fs.readFileSync(path.join(R, 'data.js'), 'utf8') + ';return DATA')();
const W = {}; new Function('window', fs.readFileSync(path.join(R, 'data-series.js'), 'utf8'))(W);
let pass = 0; const fails = [];
const ok = (name, cond, info) => cond ? pass++ : fails.push(name + (info ? ': ' + info : ''));
const dups = a => a.filter((x, i) => a.indexOf(x) !== i);
// records
for (const [k, key] of [['events', e => e.y + e.zh], ['laws', l => l.y + l.zh], ['inst', x => x.zh], ['people', p => p.zh], ['crises', c => c.y + c.zh], ['persons', p => p.id], ['appointments', a => a.id], ['claims', c => c.id]]) ok('no duplicate ' + k, !dups(DATA[k].map(key)).length, dups(DATA[k].map(key)).join(', '));
ok('events in date order', DATA.events.every((e, i, a) => !i || a[i - 1].y <= e.y));
ok('no year zero', DATA.events.every(e => e.y !== 0));
ok('every event bilingual', DATA.events.every(e => e.zh && e.en && e.dz && e.de));
ok('every event has a country', DATA.events.every(e => e.cc && e.cc.length));
ok('Malaysia flag matches tag', DATA.events.every(e => !!e.my === e.cc.includes('MY')));
ok('Asian crisis tagged MY', DATA.events.filter(e => /亚洲金融/.test(e.zh)).every(e => e.cc.includes('MY')));
ok('events mentioning Malaysia are tagged', DATA.events.every(e => !/马来西亚|Malaysia/.test(e.zh + e.dz + e.en + e.de) || e.cc.includes('MY')));
const badLife = DATA.people.filter(p => /^-?\d+$/.test(p.b) && /^-?\d+$/.test(p.d) && +p.d <= +p.b).map(p => p.en); ok('birth before death', !badLife.length, badLife.join());
for (const t of DATA.appointments) ok('term order ' + t.id, !t.end || t.start <= t.end, t.start + ' ' + t.end);
for (const office of ['chair', 'my']) { const l = DATA.appointments.filter(a => a.office === office && a.start.length > 4).sort((a, b) => a.start.localeCompare(b.start)); const over = l.filter((a, i) => i && (l[i - 1].end || '9999') > a.start).map(a => a.id); ok('no overlapping terms ' + office, !over.length, over.join()); }
ok('every appointment has a person', DATA.appointments.every(a => DATA.persons.some(p => p.id === a.person)));
ok('periods ordered', DATA.periods.every(p => p.e == null || p.e > p.s));
// claims
ok('claim sources exist', DATA.claims.every(c => c.sources.length && c.sources.every(s => DATA.sources[s])));
ok('source links are https', Object.values(DATA.sources).every(s => s.url.startsWith('https://')));
ok('no encyclopedia or video as evidence', Object.values(DATA.sources).every(s => !/wikipedia|youtube/.test(s.url)));
ok('claims bilingual and dated', DATA.claims.every(c => c.zh && c.en && c.observed && c.retrieved));
ok('event claim refs resolve', DATA.claims.every(c => c.refs.filter(r => r.startsWith('e:')).every(r => DATA.events.some(e => e.zh.includes(r.slice(2))))));
ok('crisis claim refs resolve', DATA.claims.every(c => c.refs.filter(r => r.startsWith('c:')).every(r => DATA.crises.some(x => x.zh.includes(r.slice(2))))));
ok('chair claim refs resolve', DATA.claims.every(c => c.refs.filter(r => r.startsWith('r:')).every(r => DATA.chairs.some(x => x.en === r.slice(2)))));
// series
const S = W.SERIES;
for (const s of Object.values(S)) {
  const d = s.data.map(x => String(x[0]));
  ok('series schema ' + s.id, ['name', 'definition', 'country', 'unit', 'frequency', 'aggregation', 'url', 'licence', 'verified', 'status', 'missing', 'method'].every(k => s[k]));
  ok('series order, no duplicate dates ' + s.id, d.every((x, i) => !i || d[i - 1] < x));
  ok('series values numeric ' + s.id, s.data.every(x => Number.isFinite(x[1])));
  ok('series not beyond coverage ' + s.id, d[d.length - 1].slice(0, 4) <= W.DATAMETA.coverage.slice(0, 4));
}
const at = (id, k) => Object.fromEntries(S[id].data)[k];
ok('claim matches series: fed funds 2024', at('us.ffr.annual', 2024) === 5.14);
ok('claim matches series: fed funds 2025', at('us.ffr.annual', 2025) === 4.21);
ok('claim matches series: close 2026', at('us.equity.close', '2026-12-30') === 7331.44);
ok('2026 price change 7.10%', ((7331.44 / 6845.50 - 1) * 100).toFixed(2) === '7.10');
ok('no unpublished 2026 annual values', ['us.ffr.annual', 'us.cpi.dec', 'us.cpi.avg', 'gold.usd.avg', 'us.gdp.real'].every(id => S[id].data.every(x => +x[0] < 2026)));
const c2025 = (at('us.cpi.index', '2025-12') / at('us.cpi.index', '2024-12') - 1) * 100; ok('CPI Dec/Dec recomputes', Math.abs(c2025 - at('us.cpi.dec', 2025)) < 0.01);
const rec = W.DATAMETA.recessions; ok('34 recessions, peak before trough', rec.length === 34 && rec.every(([p, t]) => p < t));
console.log(`passed ${pass}, failed ${fails.length}`); fails.forEach(f => console.log('FAIL', f)); process.exit(fails.length ? 1 : 0);
