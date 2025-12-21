import { useEffect, useState } from "react";
import { getDailySeries } from "../services/api";
import { useParams } from "react-router-dom";
import StockChart from "../Components/StockChart";

function StockDetails() {
  const [data, setData] = useState([]);
  const { symbol } = useParams();

  useEffect(() => {
    async function loadSeries(symbol) {
      try {
        const ticker = (symbol || "").toUpperCase()
        const points = await getDailySeries(ticker);
        console.log("POINTS Length:", points.length)
        console.log("FIRST POINT:", points[0])
        setData(points);
      } catch (err) {
        console.log(err);
      }
    }
    loadSeries(symbol);
  }, [symbol]);

  return (
    <div>
      <StockChart points={data} />
    </div>
  );
}

export default StockDetails;
