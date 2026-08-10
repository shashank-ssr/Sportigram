import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./AdminNavbar.css";

const sports = [
  ["Olympics", "🏅", "/admin/olympics"], ["Cricket", "🏏", "/admin/cricket"],
  ["Football", "⚽", "/admin/football"], ["Badminton", "🏸", "/admin/badminton"],
  ["Hockey", "🏑", "/admin/hockey"], ["Basketball", "🏀", "/admin/basketball"],
  ["Tennis", "🎾", "/admin/tennis"], ["Volleyball", "🏐", "/admin/volleyball"],
  ["Wrestling", "🤼", "/admin/wrestling"], ["Boxing", "🥊", "/admin/boxing"],
  ["Athletics", "🏃", "/admin/athletics"], ["Swimming", "🏊", "/admin/swimming"],
  ["Archery", "🏹", "/admin/archery"], ["Formula 1", "🏎️", "/admin/formula-1"],
  ["MotoGP", "🏍️", "/admin/motogp"], ["Kabaddi", "🤼", "/admin/kabaddi"],
];

export default function AdminNavbar() {
  const [open, setOpen] = useState(false);
  return <>
    <button className="admin-menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle administration navigation">☰</button>
    <aside className={`admin-sidebar ${open ? "is-open" : ""}`}>
      <NavLink to="/admin" end className="admin-brand" onClick={() => setOpen(false)}>
        <span>ALL SPORTS INDIA</span><small>ADMIN PANEL</small>
      </NavLink>
      <nav className="admin-nav" aria-label="Admin navigation">
        <NavLink to="/admin" end onClick={() => setOpen(false)}><b>⌂</b> Dashboard</NavLink>
        <p>SPORT MANAGEMENT</p>
        {sports.map(([name, icon, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)}><b>{icon}</b>{name}</NavLink>)}
      </nav>
    </aside>
    {open && <button className="admin-nav-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}
  </>;
}
