import WatchList from "./pages/watchlist";
import DashBoard from "./pages/DashBoard";
import StockDetails from "./pages/StockDetails";

import { Routes, Route } from "react-router-dom";
import "./CSS/App.css";

function App() {
  return (
    <>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashBoard />} />
          <Route path="/watchlist" element={<WatchList />} />
          <Route path="/stock/:symbol" element={<StockDetails />}/>
        </Routes>
      </main>
    </>
  );
}

export default App;
