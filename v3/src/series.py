#!/usr/bin/env python3
"""Reproducible data import. Usage: python3 -I series.py <folder with dataset clones>
Writes ../data-series.js (window.SERIES) with a schema record for every series."""
import csv, json, sys, pathlib, datetime
src = pathlib.Path(sys.argv[1]); out = pathlib.Path(__file__).resolve().parent.parent / 'data-series.js'
RETRIEVED = '2026-12-31'
def rows(p): return list(csv.DictReader(open(src / p, encoding='utf-8')))
def num(v):
    try: return float(v)
    except (TypeError, ValueError): return None
S = {}
def add(sid, *, name, definition, country, currency, unit, freq, agg, method, url, licence, data, official=None, sa='not seasonally adjusted', transform='none', status='final', missing='omitted, never interpolated', origin='dataset'):
    data = [[d, v] for d, v in data if v is not None]
    S[sid] = dict(id=sid, official=official, name=name, definition=definition, country=country, currency=currency, unit=unit, frequency=freq, seasonal=sa,
        transformation=transform, coverage=[data[0][0], data[-1][0]], observed=data[-1][0], aggregation=agg, method=method, url=url, licence=licence,
        verified=RETRIEVED, status=status, missing=missing, origin=origin, data=data)

# Federal funds: transcribed from FRED table RIFSPFFNA (annual averages of daily figures), retrieved 2026-12-30
FFR = "1.79 2.73 3.11 1.57 3.31 3.21 1.95 2.71 3.18 3.50 4.08 5.11 4.22 5.66 8.21 7.17 4.67 4.44 8.74 10.51 5.82 5.05 5.54 7.94 11.20 13.35 16.39 12.24 9.09 10.23 8.10 6.80 6.66 7.57 9.21 8.10 5.69 3.52 3.02 4.21 5.83 5.30 5.46 5.35 4.97 6.24 3.88 1.67 1.13 1.35 3.22 4.97 5.02 1.92 0.16 0.18 0.10 0.14 0.11 0.09 0.13 0.39 1.00 1.83 2.16 0.37 0.08 1.69 5.03 5.14 4.21".split()
add('us.ffr.annual', official='RIFSPFFNA', name=['联邦基金有效利率（年平均）', 'Effective federal funds rate, annual average'], definition='Average of daily effective federal funds rate over the calendar year. Not the policy target range and not a year-end value.',
    country='US', currency=None, unit='%', freq='annual', agg='annual average of daily figures (as published)', method='Copied from the FRED annual table (Board of Governors H.15). 2026 is not yet published there and is left out.',
    url='https://fred.stlouisfed.org/data/RIFSPFFNA', licence='US government data (Federal Reserve Board); cite source', data=[[1955 + i, float(v)] for i, v in enumerate(FFR)], origin='transcribed')

cpi = rows('cpi-us/data/cpiai.csv'); idx = {r['Date'][:7]: float(r['Index']) for r in cpi}
years = sorted({k[:4] for k in idx})
dec = []; avg = []; means = {}
for y in years:
    m = [idx[f'{y}-{i:02d}'] for i in range(1, 13) if f'{y}-{i:02d}' in idx]
    if len(m) == 12: means[int(y)] = sum(m) / 12
for y in map(int, years):
    if f'{y}-12' in idx and f'{y-1}-12' in idx: dec.append([y, round((idx[f'{y}-12'] / idx[f'{y-1}-12'] - 1) * 100, 2)])
    if y in means and y - 1 in means: avg.append([y, round((means[y] / means[y - 1] - 1) * 100, 2)])
CPI_URL = 'https://github.com/datasets/cpi-us'
add('us.cpi.dec', official='CUUR0000SA0', name=['美国CPI通胀（12月同比）', 'US CPI inflation, December on December'], definition='Change in CPI-U from December of the previous year to December.', country='US', currency=None, unit='%', freq='annual', agg='December over December', transform='percent change', method='Computed from monthly CPI-U (BLS) as mirrored by datasets/cpi-us. 2026 is not included because December is not out.', url=CPI_URL, licence='ODC-PDDL-1.0 (BLS data)', data=dec)
add('us.cpi.avg', official='CUUR0000SA0', name=['美国CPI通胀（年均）', 'US CPI inflation, annual average'], definition='Change in the average of the 12 monthly CPI-U readings.', country='US', currency=None, unit='%', freq='annual', agg='annual average over annual average', transform='percent change', method='Computed from monthly CPI-U (BLS).', url=CPI_URL, licence='ODC-PDDL-1.0 (BLS data)', data=avg)
add('us.cpi.index', official='CUUR0000SA0', name=['美国CPI指数（月度）', 'US CPI index, monthly'], definition='CPI-U, 1982-84=100.', country='US', currency=None, unit='index', freq='monthly', agg='monthly', method='As published by BLS, mirrored by datasets/cpi-us.', url=CPI_URL, licence='ODC-PDDL-1.0 (BLS data)', data=[[k, v] for k, v in idx.items()])

sh = rows('s-and-p-500/data/data.csv'); SH_URL = 'https://github.com/datasets/s-and-p-500'
last = sh[-1]['Date'][:7]
ym = lambda r: r['Date'][:7]
def sh_add(sid, col, name, definition, unit, **kw):
    add(sid, name=name, definition=definition, country='US', unit=unit, freq='monthly', agg='monthly average of daily closes; the latest month is a single day (provisional)', method='Robert Shiller dataset (mirrored by datasets/s-and-p-500). Before 1926: Cowles Commission index; 1926-1956: Standard & Poor’s composite (90 stocks, daily); from March 1957: S&P 500.', url=SH_URL, licence='ODC-PDDL-1.0; credit Robert Shiller (shillerdata.com)', data=[[ym(r), round(num(r[col]), 4) if num(r[col]) else None] for r in sh], status='latest month provisional', **kw)
sh_add('us.equity.price', 'SP500', ['美国股票指数价格（含历史重建）', 'US stock index price (reconstructed before 1957)'], 'Price index only, no dividends.', 'index points', currency='USD')
sh_add('us.equity.div', 'Dividend', ['股息（年化）', 'Dividend (annual rate)'], 'Twelve-month dividend per index share. Published with a lag.', 'index points', currency='USD')
sh_add('us.equity.cape', 'PE10', ['周期调整市盈率 CAPE', 'Cyclically adjusted P/E (CAPE)'], 'Price divided by ten-year average inflation-adjusted earnings.', 'ratio', currency=None)
sh_add('us.long.yield', 'Long Interest Rate', ['美国长期国债收益率', 'US long-term government bond yield'], 'Long interest rate series used by Shiller.', '%', currency=None)
add('us.equity.close', name=['标普500收盘价', 'S&P 500 closing level'], definition='Official daily close on selected dates.', country='US', currency='USD', unit='index points', freq='daily (selected)', agg='daily close', method='Press reports of exchange closes.', url='https://ceoeconomy.com/article/nyse-market-close-2026-12-30', licence='facts quoted from press reports', data=[['2025-12-31', 6845.50], ['2026-12-30', 7331.44]], origin='transcribed')

g = rows('gold-prices/data/annual.csv'); gm = rows('gold-prices/data/monthly.csv'); G_URL = 'https://github.com/datasets/gold-prices'
add('gold.usd.avg', name=['金价（年平均）', 'Gold price, annual average'], definition='US dollars per troy ounce, average for the year.', country='World', currency='USD', unit='USD/oz', freq='annual', agg='annual average', method='Timothy Green records to 1959; World Bank Pink Sheet from 1960.', url=G_URL, licence='CC BY 4.0 (World Bank) for 1960 on', data=[[int(r['Date'][:4]), float(r['Price'])] for r in g])
add('gold.usd.monthly', name=['金价（月平均）', 'Gold price, monthly average'], definition='US dollars per troy ounce, monthly average.', country='World', currency='USD', unit='USD/oz', freq='monthly', agg='monthly average', method='World Bank Pink Sheet.', url=G_URL, licence='CC BY 4.0 (World Bank)', data=[[r['Date'][:7], float(r['Price'])] for r in gm if r['Date'] >= '1960'])
add('oil.brent.monthly', official='DCOILBRENTEU', name=['布伦特原油（月）', 'Brent crude oil, monthly'], definition='US dollars per barrel, monthly average of spot prices.', country='World', currency='USD', unit='USD/bbl', freq='monthly', agg='monthly average', method='US EIA series mirrored by datasets/oil-prices.', url='https://github.com/datasets/oil-prices', licence='ODC-PDDL-1.0 (EIA data)', data=[[r['Date'][:7], float(r['Price'])] for r in rows('oil-prices/data/brent-monthly.csv')])
fx = rows('exchange-rates/data/monthly.csv'); FX_URL = 'https://github.com/datasets/exchange-rates'
for code, country, off, zh in [('myr', 'Malaysia', 'EXMAUS', '令吉'), ('cny', 'China', 'EXCHUS', '人民币'), ('jpy', 'Japan', 'EXJPUS', '日元')]:
    add(f'fx.usd{code}', official=off, name=[f'美元兑{zh}', f'USD/{code.upper()}'], definition=f'{code.upper()} per 1 US dollar, monthly average.', country=country, currency=code.upper(), unit=f'{code.upper()} per USD', freq='monthly', agg='monthly average', method='Federal Reserve H.10 series mirrored by datasets/exchange-rates.', url=FX_URL, licence='ODC-PDDL-1.0 (Federal Reserve data)', data=[[r['Date'][:7], num(r['Exchange rate'])] for r in fx if r['Country'] == country])
y10 = rows('bond-yields-us-10y/data/monthly.csv')
add('us.gs10', official='GS10', name=['美国10年期国债收益率', 'US 10-year Treasury yield'], definition='Constant maturity, monthly average.', country='US', currency=None, unit='%', freq='monthly', agg='monthly average', method='Federal Reserve H.15 mirrored by datasets/bond-yields-us-10y.', url='https://github.com/datasets/bond-yields-us-10y', licence='ODC-PDDL-1.0 (Federal Reserve data)', data=[[r['Date'][:7], num(r['Rate'])] for r in y10])
gu = rows('gdp-us/data/year.csv')
add('us.gdp.real', official='GDPCA', name=['美国实际GDP增长', 'US real GDP growth'], definition='Annual change in chained-dollar GDP.', country='US', currency=None, unit='%', freq='annual', agg='annual', transform='percent change', method='US Bureau of Economic Analysis, mirrored by datasets/gdp-us.', url='https://github.com/datasets/gdp-us', licence='ODC-PDDL-1.0 (BEA data)', data=[[int(r['date'][:4]), num(r['change-chained'])] for r in gu])
infl = rows('inflation/data/inflation-consumer.csv'); gdp = rows('gdp/data/gdp.csv')
for cc, zh, en in [('MYS', '马来西亚', 'Malaysia'), ('SGP', '新加坡', 'Singapore'), ('IDN', '印尼', 'Indonesia'), ('THA', '泰国', 'Thailand'), ('CHN', '中国', 'China'), ('USA', '美国', 'United States')]:
    add(f'wb.cpi.{cc}', official='FP.CPI.TOTL.ZG', name=[f'{zh}通胀', f'{en} consumer price inflation'], definition='Annual average consumer price inflation.', country=en, currency=None, unit='%', freq='annual', agg='annual average', method='World Bank indicator mirrored by datasets/inflation.', url='https://github.com/datasets/inflation', licence='CC BY 4.0 (World Bank)', data=[[int(r['Year']), round(num(r['Inflation']), 2)] for r in infl if r['Country Code'] == cc])
    add(f'wb.gdp.{cc}', official='NY.GDP.MKTP.CD', name=[f'{zh}名义GDP', f'{en} GDP, current US$'], definition='Gross domestic product in current US dollars (billions). Moves with the exchange rate.', country=en, currency='USD', unit='USD billion', freq='annual', agg='annual', transform='divided by 1e9', method='World Bank indicator mirrored by datasets/gdp.', url='https://github.com/datasets/gdp', licence='CC BY 4.0 (World Bank)', data=[[int(r['Year']), round(float(r['Value']) / 1e9, 2)] for r in gdp if r['Country Code'] == cc])

# Daily par yield curve: month-end rows since 1990 (datasets/us-treasury-yield-curve, from the US Treasury)
yc = rows('us-treasury-yield-curve/data/us-treasury-yield-curve.csv')
TEN = ['3mo', '6mo', '1yr', '2yr', '3yr', '5yr', '7yr', '10yr', '20yr', '30yr']
month = {}
for r in yc: month[r['date'][:7]] = r
CURVE = dict(maturities=TEN, years=[0.25, 0.5, 1, 2, 3, 5, 7, 10, 20, 30], rows=[[r['date']] + [num(r[t]) for t in TEN] for r in month.values()],
    url='https://github.com/datasets/us-treasury-yield-curve', licence='US government work (public domain), via datasets', method='US Treasury daily par yield curve; the last trading day of each month in the dataset (the latest month may be incomplete).', verified=RETRIEVED)

# NBER recessions (peak month, trough month)
REC = "1857-06/1858-12 1860-10/1861-06 1865-04/1867-12 1869-06/1870-12 1873-10/1879-03 1882-03/1885-05 1887-03/1888-04 1890-07/1891-05 1893-01/1894-06 1895-12/1897-06 1899-06/1900-12 1902-09/1904-08 1907-05/1908-06 1910-01/1912-01 1913-01/1914-12 1918-08/1919-03 1920-01/1921-07 1923-05/1924-07 1926-10/1927-11 1929-08/1933-03 1937-05/1938-06 1945-02/1945-10 1948-11/1949-10 1953-07/1954-05 1957-08/1958-04 1960-04/1961-02 1969-12/1970-11 1973-11/1975-03 1980-01/1980-07 1981-07/1982-11 1990-07/1991-03 2001-03/2001-11 2007-12/2009-06 2020-02/2020-04"
meta = dict(coverage='2026-12-30', built=RETRIEVED, recessions=[r.split('/') for r in REC.split()], recessionSource='https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions')
out.write_text('window.SERIES=' + json.dumps(S, ensure_ascii=False, separators=(',', ':')) + ';\nwindow.DATAMETA=' + json.dumps(meta) + ';\nwindow.CURVE=' + json.dumps(CURVE, separators=(',', ':')) + ';\n', encoding='utf-8')
print(len(S), 'series', out.stat().st_size, 'bytes')
for k in ['us.ffr.annual', 'us.cpi.dec', 'us.equity.price', 'gold.usd.avg', 'wb.cpi.MYS', 'fx.usdmyr', 'us.gs10', 'us.gdp.real']: print(k, S[k]['coverage'], S[k]['data'][-1])
