// Pure calculation functions used by the tools. No DOM here, so tests can run in node.
(function (root) {
  const monthList = (map, a, b) => Object.keys(map).filter(k => k >= a && k <= b).sort();
  const lastAtOrBefore = (map, k) => { if (map[k] != null) return map[k]; const ks = Object.keys(map).filter(x => x <= k).sort(); return ks.length ? map[ks[ks.length - 1]] : null; };

  // money-weighted annual return for a start amount, equal monthly contributions and an end value
  function irr(start, contrib, months, end) {
    const f = r => { let v = start * Math.pow(1 + r, months); for (let i = 1; i <= months; i++) v += contrib * Math.pow(1 + r, months - i); return v - end; };
    let lo = -0.5, hi = 0.5; if (f(lo) > 0 || f(hi) < 0) return null;
    for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2; if (f(mid) > 0) hi = mid; else lo = mid; }
    return Math.pow(1 + (lo + hi) / 2, 12) - 1;
  }

  // Investment in an index using monthly averages. price/div: {'YYYY-MM': v}; div is the annual dividend rate.
  // opt: {from,to,amount,monthly,reinvest,fee (annual, 0.01 = 1%),tax (on dividends), cpi, fx (local per USD)}
  function invest(price, div, opt) {
    const keys = monthList(price, opt.from, opt.to); if (keys.length < 2) return null;
    const rate = k => opt.fx ? opt.fx[k] : 1; if (opt.fx && keys.some(k => opt.fx[k] == null && k !== keys[keys.length - 1])) return null;
    const fxEnd = opt.fx ? lastAtOrBefore(opt.fx, keys[keys.length - 1]) : 1;
    let units = opt.amount / rate(keys[0]) / price[keys[0]], cash = 0, paid = opt.amount, noDiv = 0, peak = 0, mdd = 0, index = 1; const path = [[keys[0], opt.amount, opt.amount]];
    for (let i = 1; i < keys.length; i++) {
      const k = keys[i], fxk = k === keys[keys.length - 1] ? fxEnd : rate(k);
      const d = div ? div[k] : 0; if (div && d == null) noDiv++;
      const net = units * (d || 0) / 12 * (1 - (opt.tax || 0));
      if (opt.reinvest) units += net / price[k]; else cash += net;
      units *= 1 - (opt.fee || 0) / 12;
      if (opt.monthly) { units += opt.monthly / fxk / price[k]; paid += opt.monthly; }
      const value = (units * price[k] + cash) * fxk;
      index *= (price[k] + (d || 0) / 12 * (1 - (opt.tax || 0))) / price[keys[i - 1]] * (1 - (opt.fee || 0) / 12);
      peak = Math.max(peak, index, 1); mdd = Math.min(mdd, index / peak - 1);
      path.push([k, value, paid]);
    }
    const end = path[path.length - 1][1], months = keys.length - 1;
    const annual = opt.monthly ? irr(opt.amount, opt.monthly, months, end) : Math.pow(end / opt.amount, 12 / months) - 1;
    let real = null, realNote = null;
    if (opt.cpi) { const c0 = opt.cpi[keys[0]], c1 = lastAtOrBefore(opt.cpi, keys[keys.length - 1]); if (c0 && c1) { real = end * c0 / c1; if (opt.cpi[keys[keys.length - 1]] == null) realNote = 'cpi-lag'; } }
    return {from: keys[0], to: keys[keys.length - 1], months, paid, value: end, gain: end - paid, annual, maxDrawdown: mdd, real, realNote, missingDividendMonths: noDiv, path};
  }

  const compound = ({principal, rate, years, perYear, contribution}) => {
    const n = Math.round(years * perYear), r = rate / perYear, g = Math.pow(1 + r, n);
    const fv = principal * g + (contribution || 0) * (r === 0 ? n : (g - 1) / r);
    return {value: fv, paid: principal + (contribution || 0) * n, interest: fv - principal - (contribution || 0) * n};
  };
  const purchasingPower = (amount, cpiFrom, cpiTo) => ({equivalent: amount * cpiTo / cpiFrom, change: cpiTo / cpiFrom - 1, lost: 1 - cpiFrom / cpiTo});

  function bond({face, coupon, yld, years, freq}) {
    const n = Math.round(years * freq); let price = 0, w = 0;
    for (let k = 1; k <= n; k++) { const cf = face * coupon / freq + (k === n ? face : 0), pv = cf / Math.pow(1 + yld / freq, k); price += pv; w += k / freq * pv; }
    const macaulay = w / price; return {price, macaulay, modified: macaulay / (1 + yld / freq)};
  }

  function mortgage({principal, rate, years}) {
    const n = Math.round(years * 12), r = rate / 12, pay = r === 0 ? principal / n : principal * r / (1 - Math.pow(1 + r, -n));
    return {monthly: pay, total: pay * n, interest: pay * n - principal};
  }

  // historical retirement: start-of-January values; withdrawals at the start of each year, raised with inflation
  function retirement(price, div, cpi, {start, years, rate, fee}) {
    let bal = 1, w = rate; const rows = [];
    for (let y = start; y < start + years; y++) {
      const a = `${y}-01`, b = `${y + 1}-01`;
      if (price[b] == null || cpi[b] == null || price[a] == null) return {complete: false, survived: bal > 0, years: rows.length, rows};
      bal -= w; if (bal <= 0) return {complete: true, survived: false, years: rows.length, rows};
      let units = bal / price[a];
      for (let m = 2; m <= 13; m++) { const k = m === 13 ? b : `${y}-${String(m).padStart(2, '0')}`; units += units * (div[k] || 0) / 12 / price[k]; units *= 1 - (fee || 0) / 12; }
      bal = units * price[b]; w *= cpi[b] / cpi[a]; rows.push([y, bal]);
    }
    return {complete: true, survived: true, years, rows, end: bal, endReal: bal * cpi[`${start}-01`] / cpi[`${start + years}-01`]};
  }

  const drawdown = data => { let peak = -Infinity; return data.map(([k, v]) => { peak = Math.max(peak, v); return [k, (v / peak - 1) * 100]; }); };
  const rebase = data => data.length ? data.map(([k, v]) => [k, v / data[0][1] * 100]) : [];
  const deflate = (data, cpi) => { const base = lastAtOrBefore(cpi, String(data[data.length - 1][0]).slice(0, 7)); return data.map(([k, v]) => { const c = cpi[String(k).slice(0, 7)]; return c ? [k, v * base / c] : null; }).filter(Boolean); };
  const addMonths = (k, n) => { const t = +k.slice(0, 4) * 12 + +k.slice(5, 7) - 1 + n; return `${Math.floor(t / 12)}-${String(t % 12 + 1).padStart(2, '0')}`; };

  // one NBER recession: duration, stock fall from the high around it, months to regain that high (price only)
  function recession(price, cpi, peak, trough) {
    const ks = monthList(price, addMonths(peak, -12), addMonths(trough, 12)); if (!ks.length || price[peak] == null) return null;
    let hi = -Infinity, hiK = null, worst = 0, lowK = null, lowHi = null, lowHiK = null;
    for (const k of ks) { if (price[k] > hi) { hi = price[k]; hiK = k; } const dd = price[k] / hi - 1; if (dd < worst) { worst = dd; lowK = k; lowHi = hi; lowHiK = hiK; } }
    let back = null, backReal = null;
    if (lowK) for (const k of Object.keys(price).filter(k => k > lowK).sort()) { if (back == null && price[k] >= lowHi) back = k; if (cpi[k] && cpi[lowHiK] && backReal == null && price[k] / cpi[k] >= lowHi / cpi[lowHiK]) backReal = k; if (back && (backReal || !cpi[lowHiK])) break; }
    const gap = (a, b) => a && b ? (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + +b.slice(5, 7) - +a.slice(5, 7) : null;
    return {peak, trough, months: gap(peak, trough), fall: worst, highAt: lowHiK, lowAt: lowK, recoverMonths: gap(lowHiK, back), recoverRealMonths: gap(lowHiK, backReal), inflation: cpi[peak] && cpi[trough] ? cpi[trough] / cpi[peak] - 1 : null};
  }

  // Teaching model of a central bank. Quarterly; rates act with a one-quarter lag. Not a forecast.
  const SCEN = {boom: {pi: 3, u: 3.8, i: 2.5, sp: [.5, .4, .3, .1, 0, 0, 0, 0], su: [-.2, -.2, -.1, 0, 0, 0, 0, 0]},
    oil: {pi: 2.5, u: 4.5, i: 3, sp: [1.6, 1.0, .4, 0, 0, 0, 0, 0], su: [.2, .3, .2, .1, 0, 0, 0, 0]},
    panic: {pi: 2, u: 4.6, i: 3, sp: [-.3, -.4, -.3, -.1, 0, 0, 0, 0], su: [1.2, 1.0, .6, .2, 0, 0, 0, 0]}};
  const simStart = name => ({name, t: 0, pi: SCEN[name].pi, u: SCEN[name].u, i: SCEN[name].i, lag: SCEN[name].i, loss: 0, hist: [{t: 0, pi: SCEN[name].pi, u: SCEN[name].u, i: SCEN[name].i}]});
  function simStep(s, change) {
    const sc = SCEN[s.name], i = Math.max(0, s.i + change), real = s.lag - s.pi;
    const u = Math.max(2, 4.5 + 0.75 * (s.u - 4.5) + 0.2 * (real - 1) + sc.su[s.t]);
    const pi = s.pi + 0.25 * (4.5 - s.u) + 0.1 * (2 - s.pi) - 0.05 * (real - 1) + sc.sp[s.t] * 0.6;
    const loss = s.loss + (pi - 2) ** 2 + (u - 4.5) ** 2 + 0.1 * change ** 2;
    return {name: s.name, t: s.t + 1, pi, u, i, lag: i, loss, hist: [...s.hist, {t: s.t + 1, pi, u, i}]};
  }
  const taylor = (pi, u) => Math.max(0, 1 + pi + 0.5 * (pi - 2) + 0.5 * (-2 * (u - 4.5)));

  // Teaching bank: cash, bonds (with duration), loans; deposits and equity
  function bank({cash, bonds, loans, deposits, duration, rateRise, withdraw, loanLoss, haircut}) {
    const equity0 = cash + bonds + loans - deposits, bondLoss = bonds * Math.min(0.9, duration * rateRise), lLoss = loans * loanLoss;
    let need = deposits * withdraw, c = cash, b = bonds - bondLoss, l = loans - lLoss; // market values
    const fromCash = Math.min(c, need); c -= fromCash; need -= fromCash;
    const soldB = Math.min(b, need); const frac = b ? soldB / b : 0; b -= soldB; need -= soldB; const realised = bondLoss * frac;
    const soldL = Math.min(l * (1 - haircut), need); const bookL = soldL / (1 - haircut); l -= bookL; need -= soldL; const fire = bookL - soldL;
    const dep = deposits * (1 - withdraw) + 0, unrealised = bondLoss - realised;
    const equityBook = equity0 - lLoss - realised - fire, equityMarket = equityBook - unrealised;
    return {equity0, bondLoss, realised, unrealised, fireSaleLoss: fire, loanLoss: lLoss, shortfall: Math.max(0, need), equityBook, equityMarket, cash: c, bonds: b, loans: l, deposits: dep, illiquid: need > 1e-9, insolvent: equityMarket < -1e-9};
  }

  function debtPath({debt, rate, growth, primary, years}) { const out = [[0, debt]]; let d = debt; for (let t = 1; t <= years; t++) { d = d * (1 + rate) / (1 + growth) - primary; out.push([t, d]); } return out; }
  const stabilising = ({debt, rate, growth}) => debt * (rate - growth) / (1 + growth);

  const api = {invest, irr, compound, purchasingPower, bond, mortgage, retirement, drawdown, rebase, deflate, recession, simStart, simStep, taylor, bank, debtPath, stabilising, addMonths, lastAtOrBefore, SCEN};
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CALC = api;
})(typeof window !== 'undefined' ? window : this);
