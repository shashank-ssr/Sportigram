import {
  LayoutDashboard,
  Trophy,
  Users,
  Shield,
  CalendarDays,
  Newspaper,
  Settings,
  LogOut
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <h2>AISI</h2>
        <span>ADMIN PANEL</span>
      </div>

      <nav>

        <a href="/dashboard">
          <LayoutDashboard size={18} />
          Dashboard
        </a>

        <div className="sidebar-section">
          CRICKET
        </div>

        <a href="/cricket/players">
          <Users size={18} />
          Players
        </a>

        <a href="/cricket/teams">
          <Shield size={18} />
          Teams
        </a>

        <a href="/cricket/matches">
          <CalendarDays size={18} />
          Matches
        </a>

        <a href="/cricket/news">
          <Newspaper size={18} />
          News
        </a>

        <div className="sidebar-section">
          SYSTEM
        </div>

        <a href="/settings">
          <Settings size={18} />
          Settings
        </a>

        <button>
          <LogOut size={18} />
          Logout
        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;