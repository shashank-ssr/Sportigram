
import "./Football.css";

function Football() {
  return (
    <div className="sport-page">

      {/* HERO */}
      <section className="sport-hero">
        <img
    src="https://images.indianexpress.com/2023/07/Indian-football-team.jpg?w=1024"
    alt="Indian Football Team"
    className="sport-hero-image"
  />
        <div className="sport-hero-content">
          <span>AISI • FOOTBALL</span>
          <h1>Football</h1>
          <p>
            Explore teams, players, leagues, matches, rankings,
            achievements and everything about football.
          </p>
        </div>

        <div className="slider-dots">
          <span className="active"></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </section>


      {/* INTRO */}
      <section className="sport-intro">
        <span>SPORTLINK</span>

        <h2>
          Everything About
          <br />
          Football
        </h2>

        <p>
          Discover the world of football through SportLink.
          Explore teams, players, competitions, history and
          opportunities in one place.
        </p>
      </section>


      {/* ACHIEVEMENTS */}
      <section className="sport-section">
        <div className="section-heading">
          <span>ACHIEVEMENTS</span>
          <h2>Football Achievements</h2>
          <p>Explore major achievements and milestones.</p>
        </div>

        <div className="empty-content">
          Achievements data will appear here
        </div>
      </section>


      {/* TEAMS */}
      <section className="sport-section">
        <div className="section-heading">
          <span>TEAMS</span>
          <h2>Football Teams</h2>
          <p>Explore teams and their squads.</p>
        </div>

        <div className="empty-content">
          Teams data will appear here
        </div>
      </section>


      {/* LEAGUES */}
      <section className="sport-section">
        <div className="section-heading">
          <span>LEAGUES</span>
          <h2>Football Leagues</h2>
          <p>Explore major football leagues and competitions.</p>
        </div>

        <div className="empty-content">
          League data will appear here
        </div>
      </section>


      {/* HISTORY */}
      <section className="sport-section">
        <div className="section-heading">
          <span>HISTORY</span>
          <h2>History</h2>
          <p>Explore the history and evolution of the sport.</p>
        </div>

        <div className="empty-content">
          History data will appear here
        </div>
      </section>


      {/* ACADEMIES */}
      <section className="sport-section">
        <div className="section-heading">
          <span>ACADEMIES</span>
          <h2>Academies</h2>
          <p>Discover academies and development programs.</p>
        </div>

        <div className="empty-content">
          Academy data will appear here
        </div>
      </section>


      {/* MATCHES */}
      <section className="sport-section">
        <div className="section-heading">
          <span>MATCHES</span>
          <h2>Matches</h2>
          <p>Follow upcoming, live and completed matches.</p>
        </div>

        <div className="empty-content">
          Match data will appear here
        </div>
      </section>


      {/* RANKINGS */}
      <section className="sport-section">
        <div className="section-heading">
          <span>RANKINGS</span>
          <h2>Rankings</h2>
          <p>Explore team and player rankings.</p>
        </div>

        <div className="empty-content">
          Ranking data will appear here
        </div>
      </section>


      {/* PLAYERS */}
      <section className="sport-section">
        <div className="section-heading">
          <span>PLAYERS</span>
          <h2>Players</h2>
          <p>Explore player profiles and careers.</p>
        </div>

        <div className="empty-content">
          Player data will appear here
        </div>
      </section>


      {/* COACHES */}
      <section className="sport-section">
        <div className="section-heading">
          <span>COACHES</span>
          <h2>Coaches &amp; Professionals</h2>
          <p>Explore coaches and sports professionals.</p>
        </div>

        <div className="empty-content">
          Coach data will appear here
        </div>
      </section>


      {/* RECORDS */}
      <section className="sport-section">
        <div className="section-heading">
          <span>RECORDS</span>
          <h2>Records</h2>
          <p>Explore remarkable records and performances.</p>
        </div>

        <div className="empty-content">
          Records data will appear here
        </div>
      </section>


      {/* NEWS */}
      <section className="sport-section">
        <div className="section-heading">
          <span>NEWS</span>
          <h2>Latest News</h2>
          <p>Stay updated with the latest developments.</p>
        </div>

        <div className="empty-content">
          News data will appear here
        </div>
      </section>


      {/* SPORTLINK */}
      <section className="sport-footer">
        <span>SPORTLINK</span>

        <h2>
          Your Professional Network
          <br />
          for the Sports World
        </h2>

        <p>
          Connect with athletes, teams, coaches and sports
          communities through SportLink.
        </p>
      </section>

    </div>
  );
}

export default Football;
