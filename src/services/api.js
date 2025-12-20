const ALPHAVANTAGE_API_KEY = import.meta.env.VITE_ALPHAVANTAGE_API_KEY
const ALPHAVANTAGE_BASE_URL = ""
const FINNHUB_API_KEY = import.meta.env.VITE_FINNHUB_API_KEY
const FINNHUB_BASE_URL = "https://finnhub.io/api/v1"

export const getQuote = async (symbol) => {
  const response = await fetch(`${FINNHUB_BASE_URL}/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`);
  if(!response.ok) throw new Error("Qoute failed")
  const data = await response.json();
  return data
}

export const searchSymbols = async (query) => {
  const response = await fetch(`${FINNHUB_BASE_URL}/search?q=${encodeURIComponent(query)}&token=${FINNHUB_API_KEY}`);
  if(!response.ok) throw new Error("search failed")
  const data = await response.json();
  return data.result
}

export const getMarketStatus = async () => {
  const response = await fetch(`${FINNHUB_BASE_URL}/stock/market-status?exchange=US&token=${FINNHUB_API_KEY}`)
  if(!response.ok) throw new Error("Market status failed")
  const data = await response.json()
  return data
}