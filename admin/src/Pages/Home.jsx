import { Link } from "react-router-dom";
import "./Home.css";
const sports = [
  {
    name: "Cricket",
    icon: "🏏",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=900&q=80",
    players: 24,
    teams: 12,
    achievements: 18,
    path: "/admin/cricket",
  },
  {
    name: "Football",
    icon: "⚽",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=80",
    players: 18,
    teams: 10,
    achievements: 14,
    path: "/admin/football",
  },
  {
    name: "Badminton",
    icon: "🏸",
    image:
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=900&q=80",
    players: 16,
    teams: 8,
    achievements: 11,
    path: "/admin/badminton",
  },
  {
    name: "Hockey",
    icon: "🏑",
    image:
      "https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?auto=format&fit=crop&w=900&q=80",
    players: 14,
    teams: 7,
    achievements: 10,
    path: "/admin/hockey",
  },
  {
    name: "Basketball",
    icon: "🏀",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
    players: 12,
    teams: 6,
    achievements: 8,
    path: "/admin/basketball",
  },
  {
    name: "Kabaddi",
    icon: "🤼",
    image:
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0?auto=format&fit=crop&w=900&q=80",
    players: 16,
    teams: 8,
    achievements: 12,
    path: "/admin/kabaddi",
  },
  {
    name: "Tennis",
    icon: "🎾",
    image:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80",
    players: 10,
    teams: 5,
    achievements: 9,
    path: "/admin/tennis",
  },
  {
    name: "Athletics",
    icon: "🏃",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80",
    players: 18,
    teams: 7,
    achievements: 14,
    path: "/admin/athletics",
  },
];

const activities = [
  ["🏏", "New Cricket Player Added", "Cricket", "10 min ago"],
  ["⚽", "Football Team Updated", "Football", "30 min ago"],
  ["🏸", "Badminton Tournament Added", "Badminton", "1 hour ago"],
  ["🏑", "Hockey Achievement Updated", "Hockey", "2 hours ago"],
  ["🤼", "Kabaddi League Updated", "Kabaddi", "3 hours ago"],
];

function Home() {
  return (
    <main className="admin-home">
      <section className="dashboard-header">
        <div>
          <p className="eyebrow">ADMIN DASHBOARD</p>
          <h1>Welcome to All Sports India</h1>
          <p className="header-text">
            Manage sports, players, teams, leagues, achievements and
            information from one place.
          </p>
        </div>

        <div className="date-card">
          <span>Today</span>
          <strong>10 August 2026</strong>
        </div>
      </section>

      <section className="dashboard-hero">
        <div className="hero-content">
          <p>ALL SPORTS INDIA</p>
          <h2>Everything about sports, managed in one place.</h2>
          <span>
            Keep your sports information organized and ready for everyone.
          </span>

          <div className="hero-actions">
            <Link to="/admin/cricket" className="primary-btn">
              Manage Sports
            </Link>
            <Link to="/" className="secondary-btn">
              View Website
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">🏆</span>
          <div>
            <strong>16</strong>
            <p>Total Sports</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">👤</span>
          <div>
            <strong>128</strong>
            <p>Total Players</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🛡️</span>
          <div>
            <strong>64</strong>
            <p>Total Teams</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🏅</span>
          <div>
            <strong>96</strong>
            <p>Achievements</p>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-title">
          <div>
            <p className="eyebrow">MANAGEMENT</p>
            <h2>Sports Management</h2>
          </div>
          <span>16 Sports</span>
        </div>

        <div className="sports-grid">
          {sports.map((sport) => (
            <article className="sport-card" key={sport.name}>
              <div className="sport-image">
                <img src={sport.image} alt={sport.name} />
                <span>{sport.icon}</span>
              </div>

              <div className="sport-card-body">
                <h3>{sport.name}</h3>

                <div className="sport-stats">
                  <span>{sport.players} Players</span>
                  <span>{sport.teams} Teams</span>
                  <span>{sport.achievements} Achievements</span>
                </div>

                <Link to={sport.path} className="manage-link">
                  Manage Sport →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-grid">
        <div className="activity-card">
          <div className="section-title compact">
            <div>
              <p className="eyebrow">UPDATES</p>
              <h2>Recent Activity</h2>
            </div>
          </div>

          <div className="activity-list">
            {activities.map(([icon, title, sport, time]) => (
              <div className="activity-item" key={title}>
                <span className="activity-icon">{icon}</span>
                <div>
                  <strong>{title}</strong>
                  <small>{sport}</small>
                </div>
                <time>{time}</time>
              </div>
            ))}
          </div>
        </div>

        <div className="quick-card">
          <p className="eyebrow">QUICK ACTIONS</p>
          <h2>Manage Content</h2>
          <p>Add new information to keep the website updated.</p>

          <div className="quick-actions">
            <Link to="/admin/cricket">＋ Add Player</Link>
            <Link to="/admin/football">＋ Add Team</Link>
            <Link to="/admin/badminton">＋ Add Tournament</Link>
            <Link to="/admin/hockey">＋ Add Achievement</Link>
          </div>
        </div>
      </section>

      <section className="info-banner">
        <div>
          <p className="eyebrow">CONTENT MANAGEMENT</p>
          <h2>Keep All Sports India accurate and up to date.</h2>
          <p>
            Add players, teams, leagues, academies, achievements and historical
            information through the sport management pages.
          </p>
        </div>

        <div className="info-icon">🏆</div>
      </section>

      <footer className="admin-footer">
        <strong>ALL SPORTS INDIA</strong>
        <span>Admin Dashboard • All Sports India Info</span>
        <span>© 2026 All Sports India</span>
      </footer>
    </main>
  );
}

export default Home;
