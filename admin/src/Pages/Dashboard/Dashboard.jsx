import {
  Users,
  Shield,
  CalendarDays,
  Newspaper,
  Trophy,
  Activity,
  Plus,
  ArrowUpRight,
} from "lucide-react";

import AdminLayout from "../../Layouts/AdminLayout";
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    {
      title: "Players",
      value: "0",
      description: "Total cricket players",
      icon: Users,
    },
    {
      title: "Teams",
      value: "0",
      description: "Registered teams",
      icon: Shield,
    },
    {
      title: "Matches",
      value: "0",
      description: "Matches added",
      icon: CalendarDays,
    },
    {
      title: "News",
      value: "0",
      description: "Published articles",
      icon: Newspaper,
    },
  ];

  return (
    <AdminLayout>

      {/* ================= HEADER ================= */}

      <section className="dashboard-header">

        <div>
          <span className="dashboard-eyebrow">
            AISI ADMINISTRATION
          </span>

          <h1>Dashboard</h1>

          <p>
            Manage sports information, players, teams, matches
            and other content from one place.
          </p>
        </div>

        <button className="dashboard-add-btn">
          <Plus size={18} />
          Add Content
        </button>

      </section>


      {/* ================= STATS ================= */}

      <section className="dashboard-stats">

        {stats.map((stat) => {

          const Icon = stat.icon;

          return (
            <div
              className="dashboard-stat-card"
              key={stat.title}
            >

              <div className="stat-card-top">

                <div className="stat-icon">
                  <Icon size={21} />
                </div>

                <ArrowUpRight
                  size={17}
                  className="stat-arrow"
                />

              </div>

              <div className="stat-card-content">

                <span>{stat.title}</span>

                <strong>{stat.value}</strong>

                <p>{stat.description}</p>

              </div>

            </div>
          );

        })}

      </section>


      {/* ================= MAIN GRID ================= */}

      <section className="dashboard-grid">


        {/* ================= QUICK ACTIONS ================= */}

        <div className="dashboard-card quick-actions">

          <div className="card-heading">

            <div>
              <span>CONTENT MANAGEMENT</span>
              <h2>Quick Actions</h2>
            </div>

            <Activity size={20} />

          </div>


          <div className="quick-action-list">

            <button className="quick-action">

              <div className="quick-action-icon">
                <Users size={19} />
              </div>

              <div>
                <strong>Add Player</strong>
                <span>Create a new cricket player profile</span>
              </div>

              <ArrowUpRight size={17} />

            </button>


            <button className="quick-action">

              <div className="quick-action-icon">
                <Shield size={19} />
              </div>

              <div>
                <strong>Add Team</strong>
                <span>Create a new cricket team</span>
              </div>

              <ArrowUpRight size={17} />

            </button>


            <button className="quick-action">

              <div className="quick-action-icon">
                <CalendarDays size={19} />
              </div>

              <div>
                <strong>Add Match</strong>
                <span>Add an upcoming or completed match</span>
              </div>

              <ArrowUpRight size={17} />

            </button>


            <button className="quick-action">

              <div className="quick-action-icon">
                <Newspaper size={19} />
              </div>

              <div>
                <strong>Add News</strong>
                <span>Publish a cricket news article</span>
              </div>

              <ArrowUpRight size={17} />

            </button>

          </div>

        </div>


        {/* ================= OVERVIEW ================= */}

        <div className="dashboard-card overview-card">

          <div className="card-heading">

            <div>
              <span>AISI OVERVIEW</span>
              <h2>Cricket Content</h2>
            </div>

            <Trophy size={20} />

          </div>


          <div className="overview-list">

            <div className="overview-item">
              <span>Players</span>
              <strong>0</strong>
            </div>

            <div className="overview-item">
              <span>Teams</span>
              <strong>0</strong>
            </div>

            <div className="overview-item">
              <span>Matches</span>
              <strong>0</strong>
            </div>

            <div className="overview-item">
              <span>News Articles</span>
              <strong>0</strong>
            </div>

            <div className="overview-item">
              <span>Records</span>
              <strong>0</strong>
            </div>

            <div className="overview-item">
              <span>Achievements</span>
              <strong>0</strong>
            </div>

          </div>

        </div>

      </section>


      {/* ================= RECENT ACTIVITY ================= */}

      <section className="dashboard-card recent-activity">

        <div className="card-heading">

          <div>
            <span>ACTIVITY</span>
            <h2>Recent Updates</h2>
          </div>

          <Activity size={20} />

        </div>


        <div className="empty-activity">

          <div className="empty-activity-icon">
            <Activity size={22} />
          </div>

          <h3>No recent activity</h3>

          <p>
            Admin activity will appear here once you
            start adding sports information.
          </p>

        </div>

      </section>

    </AdminLayout>
  );
}

export default Dashboard;