import { Bell, Search, User } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="admin-navbar">

      {/* Left Section */}
      <div className="navbar-left">
        <div className="navbar-page-info">
          <span className="navbar-label">AISI ADMIN</span>
          <h2>Dashboard</h2>
        </div>
      </div>

      {/* Right Section */}
      <div className="navbar-right">

        {/* Search */}
        <div className="navbar-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        {/* Notifications */}
        <button
          className="navbar-icon-button"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        {/* Admin Profile */}
        <button className="admin-profile">

          <div className="admin-avatar">
            <User size={18} />
          </div>

          <div className="admin-info">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

        </button>

      </div>

    </header>
  );
}

export default Navbar;