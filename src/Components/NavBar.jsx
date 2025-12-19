import { Link } from "react-router-dom";
import { getQuote } from "../services/api";
import { useEffect, useState } from "react";

function NavBar() {
  const [price, setPrice] = useState(null);

  useEffect (() => {
    async function loadprice() {
      try{
        const stockPrice = await getQuote("AAPL")
        setPrice(stockPrice.c)
      } catch (err){
        console.log(err)
      }
    }
    loadprice()
  }, [] )

  return (
    <nav className="NavBar">
      <div className="NavBar-logo">
        <Link to="/">BenaFin</Link>
      </div>
      <div className="NavBar-buttons">
        <Link to="/">DashBoard</Link>
        <Link to="/watchlist">Watch List</Link>
      </div>
      <p>
        AAPL: {price !==null ? `$${price}` : "Loading..."}
      </p>
    </nav>
  );
}

export default NavBar
