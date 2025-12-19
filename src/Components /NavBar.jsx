import { Link } from "react-router-dom";
import { getStockPrice } from "../services /api";
import { useEffect, useState } from "react";

function NavBar() {
  const [price, setPrice] = useState(null);

  useEffect (() => {
    async function loadprice() {
      try{
        const stockPrice = await getStockPrice()
        setPrice(stockPrice)
      } catch (err){
        console.log(err)
      }
    }
    loadprice()
  }, [] )

  return (
    <nav ClassName="NavBar">
      <div ClassName="NavBar-logo">
        <Link to="/">BenaFin</Link>
      </div>
      <div ClassName="NavBar-buttons">
        <Link to="/">DashBoard</Link>
        <Link to="/watchlist">Watch List</Link>
      </div>
      <p>
        AAPL: {price !=null ? `$${price}` : "Loading..."}
      </p>
    </nav>
  );
}

export default NavBar
