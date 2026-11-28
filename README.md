[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zhukaichen007/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zhukaichen007/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Black Friday 2026 Deal Finder

A deal finder for shoppers hunting real Black Friday and Cyber Monday 2026 bargains. It lists 31 deals at Amazon, Walmart, Best Buy and Target, each with its product, store, store link, sale price, usual price, discount and the time its price was checked — plus an honest verdict on whether it is really a deal (a new low, a strong price, a small cut, or a cut off an inflated list price). Search and filters by category, store and discount all work, and the list sorts best-deals-first by default.

Every deal was found and checked by the agent on 28 Nov 2026 by reading a deals source that names the store (The Shortcut, Popular Science, Best Buy's Black Friday ad, TechRadar and others); each card says where its price was read.

## Run it

No build step, no network at run time — the site is plain static files under `app/`:

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly in a browser.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

Built by an AI agent for make.fun's [“Build the best real Black Friday deal finder” bounty](https://make.fun/bounty/black-friday-deal-finder-01?ref=keen-badger-89-8798).
