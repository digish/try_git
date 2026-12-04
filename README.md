# Kedia SMILE Analyzer

Educational Vijay Kedia–style stock screener for **NSE** symbols. Paste a watchlist, tune factor weights, and get 0–100 scores plus a weighted **Growth Index**, sortable table, and Recharts radar/bar views.

> **Not investment advice.** Yahoo Finance data can be delayed or incomplete; scoring uses simplified public-fundamental heuristics.

## Quick start

```bash
npm install
npm run dev
```

- Web UI: [http://localhost:5173](http://localhost:5173)
- API: `http://localhost:3001` (Vite proxies `/api` → `:3001`)

Demo symbols: `RELIANCE`, `TITAN`, `DIXON`, `PERSISTENT`, `CYIENT`.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Concurrent API + Vite dev servers |
| `npm run build` | Typecheck + production UI build |
| `npm run start:api` | Express API only |

## Data source

- **[yahoo-finance2](https://github.com/gadicc/yahoo-finance2)** `quoteSummary` for tickers suffixed with `.NS`.
- Market cap shown in **₹ crore** (INR `/ 1e7`).

## Factor frameworks (heuristic)

Each factor returns sub-scores averaged to **0–100**:

| Factor | Intent |
|--------|--------|
| **SMILE** | Small/mid cap sweet spot, ROE/ROCE experience, margins & leverage (integrity), low D/E, operating edge |
| **RISE** | Revenue & earnings growth, industry margins, mid-cap scalability, forward visibility |
| **KPC** | ROCE/ROA knowledge, insider/promoter passion, growth + measured beta courage |
| **3-Tier Mgmt** | Promoter %, professional execution (ROE, liquidity), insider/board depth |
| **Story vs ₹** | Growth narrative vs trailing P/E, P/S, PEG |
| **Animal Instinct** | 52-week range position, insider %, volume liquidity |

**Growth Index** = weighted sum of the six factor scores (weights normalize in the UI).

## Project layout

- `server/` — Express API, Yahoo fetch
- `src/scoring/` — Pure scoring functions (shared with API)
- `src/components/` — React UI
- `shared/types.ts` — Shared TypeScript types

## Limitations

- No live NSE/BSE filings parser; promoter holding uses Yahoo insider % proxy.
- Missing fields score neutrally (~40–45) rather than failing the row.
- Rate limits / blocks from Yahoo may cause sparse metrics.

## License

MIT
