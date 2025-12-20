import { Link } from "react-router-dom";
import { getQuote } from "../services/api";
import { getMarketStatus } from "../services/api";
import { useEffect, useState } from "react";

function NavBar() {
  const [price, setPrice] = useState(null);
  const [marketSession, setMarketSession] = useState(null);
  const [marketOpen, setMarketOpen] = useState(null);

  useEffect(() => {
    async function loadprice() {
      try {
        const stockPrice = await getQuote("AAPL");
        setPrice(stockPrice.c);
      } catch (err) {
        console.log(err);
      }
    }
    loadprice();
  }, []);

  useEffect(() => {
    async function loadMarketStatus() {
      try {
        const status = await getMarketStatus();
        console.log("market status:", status);
        setMarketOpen(status.isOpen);
        setMarketSession(status.session);
      } catch (err) {
        console.log(err);
      }
    }
    loadMarketStatus();
  }, []);

  return (
    <nav className="NavBar">
      <div className="NavBar-logo">
        <Link to="/">BenaFin</Link>
      </div>
      <div className="NavBar-buttons">
        <Link to="/">DashBoard</Link>
        <Link to="/watchlist">Watch List</Link>
      </div>
      <div className="Market-status">
        <p>
          Market:
          {marketOpen == null ? " Loading..." : marketOpen ? ` Open` : ` Closed`}
        </p>
      </div>
      <div className="Market-Session">
        <p>
          Session:
          {marketSession == null ? " Closed" : ` ${marketSession}`}
        </p>
      </div>
      <p>AAPL: {price !== null ? `$${price}` : "Loading..."}</p>
    </nav>
  );
}

export default NavBar;
