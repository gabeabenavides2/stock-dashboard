const ALPHAVANTAGE_API_KEY = import.meta.env.VITE_ALPHAVANTAGE_API_KEY
const ALPHAVANTAGE_BASE_URL = "https://www.alphavantage.co/query"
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

export async function getDailySeries(symbol) {
  const url = `${ALPHAVANTAGE_BASE_URL}?function=TIME_SERIES_DAILY&symbol=${encodeURIComponent(
    symbol
  )}&outputsize=compact&apikey=${ALPHAVANTAGE_API_KEY}`

  const res = await fetch(url)

  const text = await res.text()
  console.log("AlphaVantage raw response (first 120 chars):", text.slice(0, 120))

  let data
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error("Alpha Vantage returned non-JSON (check URL / network)")
  }

  if (data["Note"]) throw new Error("Alpha Vantage rate limit hit")
  if (data["Error Message"]) throw new Error("Invalid symbol")

  const series = data["Time Series (Daily)"]
  if (!series) throw new Error("No daily series returned")

  const points = Object.entries(series).map(([date, ohlc]) => ({
    date,
    //open: Number(ohlc["1. open"]),
    //high: Number(ohlc["2. high"]),
    //low: Number(ohlc["3. low"]),
    close: Number(ohlc["4. close"]),
    //volume: Number(ohlc["5. volume"]),
  }))

  points.sort((a, b) => a.date.localeCompare(b.date))
  return points
}
