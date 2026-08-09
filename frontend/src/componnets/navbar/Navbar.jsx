import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

import {
  FaTrophy,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaEllipsisH,
} from "react-icons/fa";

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
  { name: "Formula 1", icon: "🏎", path: "/formula-1" },
  { name: "MotoGP", icon: "🏍", path: "/motogp" },
  { name: "Kabaddi", icon: "🤼", path: "/kabaddi" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="navbar-container">

          {/* LOGO */}

          <Link to="/" className="logo">
            <FaTrophy className="logo-icon" />

            <div className="logo-text">
              <h2>AISI</h2>
              <span>ALL INDIA SPORTS INFO</span>
            </div>
          </Link>

          {/* DESKTOP MENU */}

          <nav className="desktop-menu">
            <Link to="/">Home</Link>
            <Link to="/matches">Matches</Link>
            <Link to="/news">News</Link>
            <Link to="/players">Players</Link>
            <Link to="/teams">Teams</Link>
            <Link to="/rankings">Rankings</Link>
          </nav>

          {/* SEARCH */}

          <div className="search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search players, teams..."
            />
          </div>

          {/* DESKTOP RIGHT */}

          <div className="right-icons">
            <FaBell className="icon" />

            <FaUserCircle className="icon profile" />

            <button className="login-btn">
              Login
            </button>
          </div>

          {/* MOBILE */}

          <div className="mobile-icons">

            <FaSearch className="icon" />

            <FaEllipsisH
              className="icon"
              onClick={() => setMenuOpen(!menuOpen)}
            />

          </div>

        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}

      {menuOpen && (
        <div className="mobile-menu">

          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            🏠 Home
          </Link>

          <Link
            to="/matches"
            onClick={() => setMenuOpen(false)}
          >
            🏟 Matches
          </Link>

          <Link
            to="/news"
            onClick={() => setMenuOpen(false)}
          >
            📰 News
          </Link>

          <Link
            to="/players"
            onClick={() => setMenuOpen(false)}
          >
            👤 Players
          </Link>

          <Link
            to="/teams"
            onClick={() => setMenuOpen(false)}
          >
            🏆 Teams
          </Link>

          <Link
            to="/rankings"
            onClick={() => setMenuOpen(false)}
          >
            📊 Rankings
          </Link>

          <hr />

          <h3>Sports</h3>

          {sports.map((sport) => (
            <Link
              to={sport.path}
              key={sport.path}
              onClick={() => setMenuOpen(false)}
            >
              {sport.icon} {sport.name}
            </Link>
          ))}

          <button className="mobile-login">
            Login
          </button>

        </div>
      )}

      {/* ================= SPORTS BAR ================= */}

      <section className="sports-bar">

        {sports.map((sport) => (
          <Link
            to={sport.path}
            className="sport-card"
            key={sport.path}
          >
            {sport.icon} {sport.name}
          </Link>
        ))}

      </section>
    </>
  );
}

export default Navbar;