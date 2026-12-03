<p align="center">
  <img src="public/kairo-logo.jpg" alt="Kairo bull and candlestick mark" height="84" />
</p>

<h1 align="center">Kairo</h1>

<p align="center"><strong>Personal finance clarity. A market simulator to explore what’s next.</strong></p>

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-149ECA?logo=react&logoColor=white" />
  <img alt="Vite 6" src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white" />
  <img alt="React Router 7" src="https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=222" />
</p>

Kairo brings cashflow tracking, budgets, portfolio insights, and paper trading together in one responsive interface. Use the seeded demo portfolio to explore the product, then practice trades with virtual funds in the simulated market.

> **Demo only:** prices and order-book depth are simulated. Kairo does not connect to a broker or bank, and trades never move real money.

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#product-tour">Product tour</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#deployment">Deployment</a>
</p>

---

## Product tour

| Area | Explore |
| --- | --- |
| **Landing page** | Product overview, market snapshot, and shared light/dark theme toggle. |
| **Dashboard** | Net worth, buying power, unrealized P&L, cashflow, portfolio trend, watchlist, budgets, and recent activity. |
| **Personal finance** | Add income and expenses, adjust category budgets, filter the ledger, and export transactions to CSV. |
| **Market simulator** | Screen NSE equities, US technology stocks, and crypto; search assets, manage a watchlist, and control simulated market ticks. |
| **Asset detail** | Inspect the price chart and simulated order book; submit market or limit paper orders with allocation shortcuts and a saved trade thesis. |
| **Portfolio** | Review holdings, allocation, unrealized P&L, and paper-trading execution history. |

### Routes

| Path | Page |
| --- | --- |
| `/` | Kairo landing page |
| `/dashboard` | Executive overview |
| `/finance` | Cashflow, budgets, and transaction ledger |
| `/market` | Market screener and simulator controls |
| `/market/:symbol` | Asset terminal and order ticket |
| `/portfolio` | Holdings and trade history |

## Quick start

### Requirements

- Node.js 18 or newer
- npm

### Install and run

```bash
npm ci
npm run dev
```

Open the URL Vite prints in the terminal (by default, `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## Configuration

Kairo works with built-in defaults. To customize your local setup, copy `.env.example` to `.env` and edit the values:

| Variable | Default | Description |
| --- | --- | --- |
| `VITE_APP_NAME` | `Kairo` | Browser tab title. |
| `VITE_INITIAL_CASH` | `100000` | Starting paper cash, denominated in INR. |
| `VITE_DEFAULT_CURRENCY` | `INR` | Initial display currency: `INR` or `USD`. |
| `VITE_TICK_INTERVAL_MS` | `2200` | Base interval between simulated price updates. |
| `VITE_ENV_LABEL` | `Production Ready` | Environment label shown in the app shell. |

Vite exposes `VITE_` variables in client-side code. Keep credentials and secrets out of `.env` values intended for this app.

## Demo behavior and saved data

- Starter prices, market events, and order-book levels are generated locally; they are not live market data.
- Portfolio, cash, transactions, budgets, watchlist, and theme preference are saved in browser `localStorage`.
- **Reset demo data** restores the starter finance and portfolio data in the current browser.
- The USD display is illustrative: INR-base demo values are converted at a fixed rate of ₹83.2 per USD.
- `/` focuses the market search field, and `Space` toggles the simulator when focus is outside a text input.

## Built with

- React 18 and Vite 6
- React Router 7
- JavaScript and JSX
- CSS Modules with shared design tokens
- Lucide icons and custom responsive SVG charts
- Browser `localStorage` for demo persistence

## Project structure

```text
public/                  Static logo and Netlify SPA redirect
src/
  components/            Forms, charts, panels, and reusable UI
  data/                  Seed portfolio, transactions, and assets
  pages/                  Landing page
  styles/                 Design tokens and theme styles
  utils/                  App configuration
  App.jsx                 Shared state, routing, and app shell
  main.jsx                React entry point
```

## Deployment

The repository includes `netlify.toml` and `public/_redirects` for client-side route fallback on Netlify.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |

## License

This repository does not currently include a `LICENSE` file.
