# Kairo

**A clearer view of your money. A safer place to explore the market.**

Kairo brings everyday cashflow, monthly budgets, portfolio tracking, and paper trading into one responsive React app. Its built-in market simulator uses virtual money and generated prices, so every trade stays a practice trade.

![Kairo bull and candlestick logo](public/kairo-logo.jpg)

## What you can do

- **See your financial picture:** net worth, buying power, unrealized P&L, cashflow, and savings rate.
- **Track cashflow:** add income and expenses, search and filter the ledger, export CSV, and adjust category budgets.
- **Explore simulated markets:** screen NSE equities, US technology stocks, and crypto; search symbols; and build a watchlist.
- **Practice trades:** place market or limit buy/sell orders, set allocation sizes, save a trade thesis, and review your holdings and trade history.
- **Keep your own setup:** toggle light and dark themes, change the display currency, and persist demo data in your browser.
- **Explore on desktop or mobile:** layouts adapt to smaller screens, with direct links between markets, assets, and portfolio positions.

## Screens

| Route | What’s there |
| --- | --- |
| `/` | Kairo landing page and product overview |
| `/dashboard` | Net worth, portfolio trend, watchlist, budgets, and recent activity |
| `/finance` | Cashflow summary, transaction form, budgets, expense breakdown, and ledger |
| `/market` | Searchable market screener and simulator controls |
| `/market/:symbol` | Asset chart, simulated order book, order ticket, position, and trade history |
| `/portfolio` | Holdings, allocation, P&L, and execution history |

## Run locally

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## Configuration

Copy `.env.example` to `.env` to change the local defaults:

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_APP_NAME` | `Kairo` | Browser title |
| `VITE_INITIAL_CASH` | `100000` | Starting simulated cash in INR |
| `VITE_DEFAULT_CURRENCY` | `INR` | Initial display currency (`INR` or `USD`) |
| `VITE_TICK_INTERVAL_MS` | `2200` | Simulated market tick interval |
| `VITE_ENV_LABEL` | `Production Ready` | Environment label in the app |

Vite exposes client-side variables prefixed with `VITE_`; don’t put secrets in them.

## Notes on demo data

Market prices and order-book depth are generated locally. The app does not connect to a broker, bank, or live market feed, and paper orders do not move real money. Portfolio state is stored in this browser’s `localStorage`; use **Reset demo data** to restore the starter portfolio. The USD view converts the INR-based demo values at a fixed illustrative rate of ₹83.2 per USD.

## Stack

- React 18 and Vite
- React Router 7
- CSS Modules with shared design tokens
- Lucide icons and hand-built responsive SVG charts
- Browser `localStorage` for demo persistence

## Deploy

The repository includes `netlify.toml` and `public/_redirects` for a Vite build with SPA route fallback. Connect the repository to Netlify and use the included build settings:

- Build command: `npm run build`
- Publish directory: `dist`

## License

No license has been added yet. All rights remain with the project owner.
