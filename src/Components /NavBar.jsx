import { Link } from "react-router-dom";

function NavBar() {
  return (
    <nav className="NavBar">
      <div className="NavBar-logo">
        <Link to="/">BenaFin</Link>
      </div>
      <div ClassName="NavBar-buttons">
        <Link to="/">DashBoard</Link>
        <Link to="/watchlist">Watch List</Link>
      </div>
    </nav>
  );
}

export default NavBar
