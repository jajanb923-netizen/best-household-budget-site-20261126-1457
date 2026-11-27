# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jajanb923-netizen/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jajanb923-netizen/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeLedger is the Alvarez family's household budget site: every dollar planned, every bill tracked, every goal in sight. Dashboard, transactions, budgets, bills, savings goals and reports — all working in the browser from static files, with real November 2026 figures and every control doing what it says.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — dashboard, transactions, budget, bills, goals and reports, each reached by a link. Add a transaction, edit a budget, mark a bill paid or feed a savings goal and the whole site updates; figures persist in the browser (Reset demo data restores the seed month).

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library:

- `app/index.html` — shell, navigation, footer
- `app/style.css` — the design system (deep green, cream, amber)
- `app/data.js` — the seed month: 43 transactions, 9 budgets, 8 bills, 3 goals
- `app/store.js` — state, localStorage, every derived total
- `app/charts.js` — pure-SVG donut and trend bars, no library
- `app/views.js` — one renderer per page, all controls wired
- `app/main.js` — hash router and first render

---

<sub>Entered on [make.fun](https://make.fun/?ref=jajanb923-netizen&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
