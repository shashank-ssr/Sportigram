import { useState } from "react";
import "./Navbar.css";

import {
  FaTrophy,
  FaSearch,
  FaBell,
  FaUserCircle,
  FaEllipsisH,
} from "react-icons/fa";

const sports = [
  "🏅 Olympics",
  "🏏 Cricket",
  "⚽ Football",
  "🏸 Badminton",
  "🏑 Hockey",
  "🏀 Basketball",
  "🎾 Tennis",
  "🏐 Volleyball",
  "🤼 Wrestling",
  "🥊 Boxing",
  "🏃 Athletics",
  "🏊 Swimming",
  "🏹 Archery",
  "🏎 Formula 1",
  "🏍 MotoGP",
  "🏏 Kabaddi",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="navbar-container">

          {/* LOGO */}

          <div className="logo">
            <FaTrophy className="logo-icon" />

            <div className="logo-text">
              <h2>SPORTIGRAM</h2>
              <span>Everything Sports</span>
            </div>
          </div>

          {/* DESKTOP MENU */}

          <nav className="desktop-menu">
            <a href="/">Home</a>
            <a href="/">Matches</a>
            <a href="/">News</a>
            <a href="/">Players</a>
            <a href="/">Teams</a>
            <a href="/">Rankings</a>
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

          <a href="/">🏠 Home</a>

          <a href="/">🏟 Matches</a>

          <a href="/">📰 News</a>

          <a href="/">👤 Players</a>

          <a href="/">🏆 Teams</a>

          <a href="/">📊 Rankings</a>

          <hr />

          <h3>Sports</h3>

          {sports.map((sport) => (
            <a href="/" key={sport}>
              {sport}
            </a>
          ))}

          <button className="mobile-login">
            Login
          </button>

        </div>
      )}

      {/* ================= SPORTS BAR ================= */}

      <section className="sports-bar">

        {sports.map((item) => (

          <div
            className="sport-card"
            key={item}
          >
            {item}
          </div>

        ))}

      </section>
    </>
  );
}

export default Navbar;