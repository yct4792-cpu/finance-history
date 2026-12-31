# Calculation test report (V2.5 onwards)

37 passed, 0 failed. Run: node tests/calc.test.js

| Test | Expected | Got | Result |
|---|---|---|---|
| compound: 1000 at 10% for 2 years, annual | 1210 | 1210 | pass |
| compound: 100 a month, 12 months, 12% monthly compounding | 1268.250301 | 1268.250301 | pass |
| compound: zero rate | 860 | 860 | pass |
| purchasing power: CPI 100 to 250 | 100 | 100 | pass |
| bond at par (5% coupon, 5% yield) | 100 | 100 | pass |
| zero-coupon bond 2 years at 10% | 82.644628 | 82.644628 | pass |
| zero-coupon duration equals maturity | 7 | 7 | pass |
| bond price falls when yield rises | true | true | pass |
| mortgage 100000, 6%, 30 years monthly payment | 599.5505 | 599.550525 | pass |
| mortgage zero rate | 100 | 100 | pass |
| invest: round trip returns the stake | 1000 | 1000 | pass |
| invest: drawdown -50% | -0.5 | -0.5 | pass |
| invest: monthly 100 buys at the low | 1300 | 1300 | pass |
| invest: dividends reinvested | 1020.1 | 1020.1 | pass |
| invest: dividends paid out | 1020 | 1020 | pass |
| invest: 30% tax on dividends | 1014 | 1014 | pass |
| invest: currency doubles, local value doubles | 2000 | 2000 | pass |
| invest: inflation 10% deflates the value | 909.090909 | 909.090909 | pass |
| money-weighted return of a flat 1% a month | 0.126825 | 0.126825 | pass |
| drawdown series | -50 | -50 | pass |
| rebase | 150 | 150 | pass |
| month arithmetic | 200102 | 200102 | pass |
| debt path stable at r = g with zero primary balance | 1 | 1 | pass |
| stabilising primary balance | 0.019417 | 0.019417 | pass |
| bank: unrealised bond loss = 30 x 5 x 3% | 4.5 | 4.5 | pass |
| bank: market equity | 5.5 | 5.5 | pass |
| bank: a run turns paper losses into real ones | true | true | pass |
| bank balance sheet adds up after a run | true | true | pass |
| simulator: raising rates lowers inflation after the oil shock | true | true | pass |
| simulator: and raises unemployment | true | true | pass |
| Taylor rule at target | 3 | 3 | pass |
| real data: price-only value equals the price ratio | 788.150871 | 788.150871 | pass |
| real data: total return beats price only | true | true | pass |
| 1929 recession: monthly-average fall between 80% and 90% | true | true | pass |
| 1929 high regained (price only) in the 1950s | true | true | pass |
| retirement: 6% from 1966 runs out | true | true | pass |
| retirement: 3% from 1982 survives 30 years | true | true | pass |
