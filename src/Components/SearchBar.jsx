import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchSymbols } from "../services/api";

function SearchBar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [recentTickers, setRecentTickers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [resultsLoading, setResultsLoading] = useState(false);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  function addRecentTicker(ticker) {
    const key = "recentTickers";
    const existing = JSON.parse(localStorage.getItem(key)) || [];

    const upper = ticker.trim().toUpperCase();
    const updated = [upper, ...existing.filter((t) => t !== upper)].slice(0, 8);

    localStorage.setItem(key, JSON.stringify(updated));
    return updated;
  }

  function getRecentTicker() {
    const recent = JSON.parse(localStorage.getItem("recentTickers")) || [];
    return recent;
  }

  const handleSearch = async (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    if (loading) return;
    setLoading(true);
    try {
      const updated = addRecentTicker(query);
      setRecentTickers(updated);
      const matches = await searchSymbols(query);
      setResults(matches);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setRecentTickers(getRecentTicker());
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handlePickTicker(t) {
    setSearchQuery(t);
    const updated = addRecentTicker(t);
    setRecentTickers(updated);
  }

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setResults([]);
      return;
    }

    setResultsLoading(true);

    const timer = setTimeout(async () => {
      try {
        const matches = await searchSymbols(q);
        setResults(matches);
      } catch (err) {
        console.error(err);
        setResults([]);
      } finally {
        setResultsLoading(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  function handlePickResult(r) {
    setSearchQuery(r.symbol);

    const updated = addRecentTicker(r.symbol);
    setRecentTickers(updated);
    setDropdownOpen(false);
    navigate(`/stock/${r.symbol}`);
  }

  function clearRecentTickers() {
    localStorage.removeItem("recentTickers");
    setRecentTickers([]);
  }

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="search for stocks..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setDropdownOpen(true)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      {dropdownOpen && (
        <div className="dropdown">
          {searchQuery.trim() ? (
            //results mode
            resultsLoading ? (
              <div className="dropdown-empty"> Searching...</div>
            ) : results.length > 0 ? (
              results.map((r) => (
                <button
                  key={r.symbol}
                  type="button"
                  className="dropdown-item"
                  onClick={() => handlePickResult(r)}
                >
                  <strong>{r.symbol}</strong>
                  <div className="dropdown-sub">{r.description}</div>
                </button>
              ))
            ) : (
              <div className="dropdown-empty">No matches</div>
            )
          ) : //recents mode
          recentTickers.length > 0 ? (
            <>
              {recentTickers.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="dropdown-item"
                  onClick={() => handlePickTicker(t)}
                >
                  {t}
                </button>
              ))}

              <div className="dropdown_divider" />
              <button
                type="button"
                className="dropdown-item drop-down-clear"
                onClick={() => {
                  clearRecentTickers();
                }}
              >
                clear recent searches
              </button>
            </>
          ) : (
            <div className="dropdown-empty">No recent searches</div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
