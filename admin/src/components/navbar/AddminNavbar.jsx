import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./AdminNavbar.css";

const sports = [
  { name: "Olympics", icon: "🏅", path: "/olympics" },
  { name: "Cricket", icon: "🏏", path: "/cricket" },
  { name: "Football", icon: "⚽", path: "/football" },
  { name: "Badminton", icon: "🏸", path: "/badminton" },
  { name: "Hockey", icon: "🏑", path: "/hockey" },
  { name: "Basketball", icon: "🏀", path: "/basketball" },
  { name: "Tennis", icon: "🎾", path: "/tennis" },
  { name: "Volleyball", icon: "🏐", path: "/volleyball" },
  { name: "Wrestling", icon: "🤼", path: "/wrestling" },
  { name: "Boxing", icon: "🥊", path: "/boxing" },
  { name: "Athletics", icon: "🏃", path: "/athletics" },
  { name: "Swimming", icon: "🏊", path: "/swimming" },
  { name: "Archery", icon: "🏹", path: "/archery" },
  { name: "Formula 1", icon: "🏎️", path: "/formula-1" },
  { name: "MotoGP", icon: "🏍️", path: "/motogp" },
  { name: "Kabaddi", icon: "🤼", path: "/kabaddi" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      {/* TOP BAR */}
      <div className="navbar-top">

        {/* LOGO */}
        <NavLink to="/" className="brand">
          <div className="brand-title">AISI</div>
          <div className="brand-subtitle">All India Sports Info</div>
        </NavLink>

        {/* DESKTOP MENU */}
        <nav className="desktop-menu">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/matches">Matches</NavLink>
          <NavLink to="/news">News</NavLink>
          <NavLink to="/teams">Teams</NavLink>
          <NavLink to="/athletes">Athletes</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>

        {/* LOGIN */}
        <NavLink to="/login" className="login-btn">
          Login
        </NavLink>

        {/* MOBILE BUTTON */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>

      </div>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Home
        </NavLink>

        <NavLink to="/matches" onClick={() => setMenuOpen(false)}>
          Matches
        </NavLink>

        <NavLink to="/news" onClick={() => setMenuOpen(false)}>
          News
        </NavLink>

        <NavLink to="/teams" onClick={() => setMenuOpen(false)}>
          Teams
        </NavLink>

        <NavLink to="/athletes" onClick={() => setMenuOpen(false)}>
          Athletes
        </NavLink>

        <NavLink to="/about" onClick={() => setMenuOpen(false)}>
          About
        </NavLink>
      </div>

      {/* SPORTS */}
      <div className="category-section">

        <div className="category-header">
          <span>SPORTS</span>
        </div>

        <div className="sports-list">
          {sports.map((sport) => (
            <NavLink
              key={sport.path}
              to={sport.path}
              className="sport-item"
            >
              <span className="sport-icon">{sport.icon}</span>
              <span>{sport.name}</span>
            </NavLink>
          ))}
        </div>

      </div>

    </header>
  );
}

export default Navbar;