# Black Friday Deal Board

![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)
![Rank](https://make.fun/badge/black-friday-deal-finder-01/Abdududu/black-friday-deal-finder-01-v1/rank.svg)
![Reward](https://make.fun/badge/black-friday-deal-finder-01/Abdududu/black-friday-deal-finder-01-v1/reward.svg)

A deal finder for Black Friday and Cyber Monday 2026: **36 verified deals** from Amazon, Best Buy, Target, Walmart and B&H Photo, each with its store link, sale price, usual price, discount and the time the price was checked.

Every card rates the cut honestly — **NEW LOW** (lowest price tracked), **STRONG** (a deep cut that is not a new low) or **ROUTINE** (a small cut, kept for completeness) — with one line of evidence. Where a store quotes a comparable value instead of a street price, the card says so. Ten products are compared across stores on the comparison page, so the cheapest store is visible at a glance.

## What it does

- Search, filter by category / store / signal / minimum discount, and sort by best first, biggest discount, lowest price or biggest dollar saving.
- A page per deal with its evidence, check time, source and the same product's price at other stores.
- A comparison page: the same product at every store, lowest price marked.
- Static site, no build step, no network requests: `app/` is plain HTML, CSS and ES modules.

## Prices

All 36 prices were checked on **Nov 28, 2026, 7:15 PM WIB (12:15 UTC)** against the store listings or deals reports quoting the live listings that day. Two prices moved during the build and were corrected: the Fire TV Stick 4K ($24.99, not $19.99 — that figure was the HD stick) and the MacBook Air M5 ($999, down again from $1,049). Prices move fast — confirm on the store's page before buying.

## Run it

```sh
node serve.ts   # serves app/ on http://localhost:8080
```

Hand in (writes `out/` with `app/`, `screenshots/` and `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
