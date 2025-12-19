const API_KEY = "d525n29r01qu5pvmi69gd525n29r01qu5pvmi6a0"
const BASE_URL = "https://finnhub.io/api/v1"

export const getStockPrice = async () => {
  const response = await fetch(`${BASE_URL}/quote?symbol=AAPL&token=${API_KEY}`);
  const data = await response.json();
  return data.c
}