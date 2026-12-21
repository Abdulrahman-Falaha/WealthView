# WealthView – Portfolio Analyzer

A frontend-only wealth advisor dashboard for a fictional client (James Anderson).
**All data is simulated. Prices are not live market prices.**

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # static build in dist/ (deploy to Vercel / Netlify as-is)
```

## Structure

```
src/
  types/portfolio.ts     Holding, AssetClass, summary & insight types
  data/sampleData.ts     Client, sample holdings, simulated history index
  lib/calculations.ts    Pure financial functions (market value, cost basis, G/L, allocation, period return)
  lib/insights.ts        Rule-based portfolio checks and their thresholds
  lib/format.ts          Currency / percent / date formatting
  components/            Presentational React components (cards, charts, table, dialogs)
  App.tsx                Holds the single `holdings` state; everything else is derived from it
```

## Design notes

- **One source of truth.** Only raw inputs (quantity, average price, current price) are stored.
  Every card, chart, table cell and insight is computed from `holdings` on each render.
- **Performance history** is a simulated index (1.0 = today) multiplied by the current
  portfolio value, so the last chart point always equals Total Portfolio Value. The period
  return shown is `(end − start) / start` of the visible chart points.
- **Zero-safe maths.** `safePct` returns 0 when the denominator is 0, so an empty portfolio
  or a zero cost basis never produces `NaN` / `Infinity`.
- **Insights** are simple threshold checks (tech > 30%, equities > 60%, cash < 5%,
  single holding > 15%). They are illustrative, not a risk model.
