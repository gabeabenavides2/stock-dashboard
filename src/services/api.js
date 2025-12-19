const API_KEY = "d525n29r01qu5pvmi69gd525n29r01qu5pvmi6a0"
const BASE_URL = "https://finnhub.io/api/v1"

export const getQuote = async (symbol) => {
  const response = await fetch(`${BASE_URL}/quote?${symbol}=AAPL&token=${API_KEY}`);
  if(!response.ok) throw new Error("Qoute failed to")
  const data = await response.json();
  return data
}