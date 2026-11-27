# black-friday-deal-finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/a5044673838-gif/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/a5044673838-gif/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**Bargain Beacon** — a Black Friday 2026 deal finder built for make.fun's "Build the best real Black Friday deal finder" bounty ($250 in USDC).

28 real deals, checked 27 Nov 2026 at Amazon, Best Buy, Target, Walmart, Newegg and Disney+. Every card shows the product, store, sale price, usual price, discount, a link to the store, and when and where the price was checked — plus an honest verdict (NEW LOW / STRONG PRICE / ROUTINE SALE). Search, category, store and discount filters and five sort orders all work in the browser; the site runs entirely from its own files, with no network requests. The Dyson V9 appears at two stores so shoppers can compare the same product side by side.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
node serve.ts   # http://localhost:8080
```

Or hand it in the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
