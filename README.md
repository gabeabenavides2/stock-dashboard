# BenaFin – Stock Dashboard

A React-based stock market dashboard that displays live market data using external APIs.  
This project is built as a portfolio application to practice real-world frontend development patterns such as async data fetching, state management, component architecture, and working with third-party financial data.

---

## 🚀 Features

### Current
- **Live Stock Quotes** – Fetches real-time price data using the Finnhub API
- **Market Overview** – Displays market and sector proxies (e.g. SPY, XLK, XLF)
- **Async Data Flow** – Uses `async/await`, loading states, and error handling
- **Reusable Components** – Clean, modular React component structure
- **Environment Variable Safety** – API keys managed via `.env`

### Planned
- Stock search by ticker symbol
- Watchlist with `localStorage` persistence
- Historical price charts (Alpha Vantage)
- Improved UI styling and responsiveness
- Error and empty-state UI enhancements

---

## 🧱 Tech Stack

- **Frontend:** React + Vite  
- **Language:** JavaScript  
- **APIs:**  
  - Finnhub (live quotes)  
  - Alpha Vantage (historical price data)  
- **Tooling:** Git, GitHub  

---

## 📁 Project Structure

```text
src/
├── api/
│   ├── finnhub.js
│   └── alphaVantage.js
├── components/
│   ├── StockCard.jsx
│   └── NavBar.jsx
├── pages/
│   ├── Dashboard.jsx
│   └── Watchlist.jsx
├── App.jsx
└── main.jsx
```
---

## Getting Started
- **Prerequisites:** 
  -Node.js (v18+ recommended)
  -npm

- **Installation:** 
  git clone https://github.com/gabeabenavides2/stock-dashboard.git
  cd stock-dashboard
  npm install

---

## Data Sources & Design Choices
- **Live Prices:** Pulled from Finnhub’s quote endpoint for reliability and simplicity
- **Sector Performance:** Represented using ETFs (SPY, XLK, XLF) as industry-standard proxies
- **Historical Charts:** Alpha Vantage is used to avoid paid candle data limitations

---

## Project Goals 
-Build a realistic, production-style React application
-Demonstrate understanding of async APIs and state-driven UI
-Create a strong portfolio project suitable for internships and junior roles
-Practice clean architecture and incremental development

---

## Status 
This project is actively under development. Features are added incrementally with a focus on correctness, clarity, and maintainability rather than premature optimization or polish.

---

## License 
This project is for educational and portfolio purposes.