import { useEffect, useState } from "react";
import SportPage from "../SportPage";
import api from "../../../services/api";
import "./Cricket.css";

export default function Cricket() {
  // =========================================================
  // STATE
  // =========================================================

  const [cricket, setCricket] = useState(null);

  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [competitions, setCompetitions] = useState([]);
  const [academies, setAcademies] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [history, setHistory] = useState([]);
  const [records, setRecords] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // HELPER
  // =========================================================

  const getArrayData = (response) => {
    const data = response?.data;

    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data?.data)) {
      return data.data;
    }

    if (Array.isArray(data?.items)) {
      return data.items;
    }

    if (Array.isArray(data?.results)) {
      return data.results;
    }

    return [];
  };

  // =========================================================
  // LOAD CRICKET DATA
  // =========================================================

  useEffect(() => {
    fetchCricketData();
  }, []);

  const fetchCricketData = async () => {
    try {
      setLoading(true);
      setError("");

      console.log("Loading Cricket...");

      // =====================================================
      // 1. GET CRICKET SPORT
      // =====================================================

      const cricketResponse = await api.get(
        "/sports/cricket"
      );

      console.log(
        "Cricket response:",
        cricketResponse.data
      );

      const cricketData = cricketResponse.data;

      if (!cricketData) {
        throw new Error(
          "Cricket information was not returned by the server."
        );
      }

      setCricket(cricketData);

      const sportId = cricketData._id;

      if (!sportId) {
        throw new Error(
          "Cricket sport ID was not returned."
        );
      }

      console.log(
        "Cricket Sport ID:",
        sportId
      );

      // =====================================================
      // 2. LOAD RELATED DATA
      // =====================================================

      const [
        playersResponse,
        teamsResponse,
        competitionsResponse,
        academiesResponse,
        achievementsResponse,
        historyResponse,
        recordsResponse,
      ] = await Promise.all([
        api.get(
          `/players?sport=${sportId}`
        ),

        api.get(
          `/teams?sport=${sportId}`
        ),

        api.get(
          `/competitions?sport=${sportId}`
        ),

        api.get(
          `/academies?sport=${sportId}`
        ),

        api.get(
          `/achievements?sport=${sportId}`
        ),

        api.get(
          `/history?sport=${sportId}`
        ),

        api.get(
          `/records?sport=${sportId}`
        ),
      ]);

      // =====================================================
      // 3. STORE RELATED DATA
      // =====================================================

      setPlayers(
        getArrayData(playersResponse)
      );

      setTeams(
        getArrayData(teamsResponse)
      );

      setCompetitions(
        getArrayData(competitionsResponse)
      );

      setAcademies(
        getArrayData(academiesResponse)
      );

      setAchievements(
        getArrayData(achievementsResponse)
      );

      setHistory(
        getArrayData(historyResponse)
      );

      setRecords(
        getArrayData(recordsResponse)
      );

      console.log(
        "Cricket data loaded successfully."
      );

    } catch (err) {
      console.error(
        "Failed to fetch Cricket data:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load Cricket information."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="sport-loading">
        Loading Cricket information...
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error) {
    return (
      <div className="sport-error">

        <h2>
          Unable to load Cricket
        </h2>

        <p>{error}</p>

        <button onClick={fetchCricketData}>
          Try Again
        </button>

      </div>
    );
  }

  // =========================================================
  // NO CRICKET DATA
  // =========================================================

  if (!cricket) {
    return (
      <div className="sport-error">
        Cricket information is not available.
      </div>
    );
  }

  // =========================================================
  // SPORT DATA FROM MONGODB
  // =========================================================

  const sportData = cricket.sportData || {};

  const governingBody =
    sportData.governingBody || "Not available";

  const internationalGoverningBody =
    sportData.internationalGoverningBody ||
    "Not available";

  const origin =
    sportData.origin || "Not available";

  // =========================================================
  // CRICKET IMAGE
  // =========================================================

  const cricketImage =
    "https://cf-images.assettype.com/outlookindia/2025-03-09/ek4wx47i/India-win-Champions-Trophy-2025-ap-photo.jpg?w=800&auto=format%2Ccompress&fit=max&format=webp&dpr=1.0";

  // =========================================================
  // OVERVIEW
  // =========================================================

  const overview =
    cricket.description ||
    "Follow teams, players, matches, rankings, leagues and everything happening in the world of cricket.";

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="cricket-page">

      {/* =====================================================
          PUBLIC SPORT PAGE
      ===================================================== */}

      <SportPage
        sport={cricket.name || "Cricket"}
        eyebrow="AISI • CRICKET"
        image={cricketImage}
        overview={overview}

        stats={[
          [players.length, "Players"],
          [teams.length, "Teams"],
          [competitions.length, "Competitions"],
          [achievements.length, "Achievements"],
        ]}

        features={[
          {
            label: "Governing body",
            value: governingBody,
          },
          {
            label: "International body",
            value: internationalGoverningBody,
          },
          {
            label: "Origin",
            value: origin,
          },
        ]}

        history={
          history.length > 0
            ? history[0]?.details ||
              history[0]?.description ||
              "Cricket has a rich history."
            : "Explore the history and evolution of cricket."
        }

        india={
          cricket.indiaSummary ||
          "Indian cricket blends tradition, professionalism and world-class competition."
        }
      />

      {/* =====================================================
          CRICKET CONTENT
      ===================================================== */}

      <main className="cricket-content">

        {/* ===================================================
            BASIC INFORMATION
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>AISI • CRICKET</span>

            <h2>About Cricket</h2>

          </div>

          <div className="cricket-info-card">

            <div className="info-item">

              <span>Sport</span>

              <strong>
                {cricket.name || "Cricket"}
              </strong>

            </div>

            <div className="info-item">

              <span>Governing Body</span>

              <strong>
                {governingBody}
              </strong>

            </div>

            <div className="info-item">

              <span>
                International Body
              </span>

              <strong>
                {internationalGoverningBody}
              </strong>

            </div>

            <div className="info-item">

              <span>Origin</span>

              <strong>
                {origin}
              </strong>

            </div>

          </div>

          {cricket.description && (
            <p className="section-description">
              {cricket.description}
            </p>
          )}

        </section>

        {/* ===================================================
            PLAYERS
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>PLAYER DATABASE</span>

            <h2>Cricket Players</h2>

          </div>

          {players.length === 0 ? (
            <div className="empty-state">
              No cricket players have been added yet.
            </div>
          ) : (
            <div className="cricket-grid players-grid">

              {players.map((player) => (

                <article
                  className="cricket-card player-card"
                  key={player._id}
                >

                  {player.profileImage && (
                    <img
                      src={player.profileImage}
                      alt={player.name}
                      className="player-image"
                    />
                  )}

                  <div className="card-content">

                    <h3>{player.name}</h3>

                    <p className="card-meta">
                      {player.country ||
                        "Country not available"}
                    </p>

                    {player.role && (
                      <div className="card-tag">
                        {player.role}
                      </div>
                    )}

                    {player.sportData?.battingStyle && (
                      <p>
                        <strong>
                          Batting:
                        </strong>{" "}
                        {player.sportData.battingStyle}
                      </p>
                    )}

                    {player.sportData?.bowlingStyle && (
                      <p>
                        <strong>
                          Bowling:
                        </strong>{" "}
                        {player.sportData.bowlingStyle}
                      </p>
                    )}

                    {player.biography && (
                      <p className="card-description">
                        {player.biography}
                      </p>
                    )}

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        {/* ===================================================
            TEAMS
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>TEAM DATABASE</span>

            <h2>Cricket Teams</h2>

          </div>

          {teams.length === 0 ? (
            <div className="empty-state">
              No cricket teams have been added yet.
            </div>
          ) : (
            <div className="cricket-grid">

              {teams.map((team) => (

                <article
                  className="cricket-card"
                  key={team._id}
                >

                  {team.logo && (
                    <img
                      src={team.logo}
                      alt={team.name}
                      className="team-logo"
                    />
                  )}

                  <div className="card-content">

                    <h3>{team.name}</h3>

                    {team.country && (
                      <p>
                        <strong>
                          Country:
                        </strong>{" "}
                        {team.country}
                      </p>
                    )}

                    {team.founded && (
                      <p>
                        <strong>
                          Founded:
                        </strong>{" "}
                        {team.founded}
                      </p>
                    )}

                    {team.homeGround && (
                      <p>
                        <strong>
                          Home Ground:
                        </strong>{" "}
                        {team.homeGround}
                      </p>
                    )}

                    {team.description && (
                      <p className="card-description">
                        {team.description}
                      </p>
                    )}

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        {/* ===================================================
            COMPETITIONS
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>COMPETITIONS</span>

            <h2>
              Leagues & Tournaments
            </h2>

          </div>

          {competitions.length === 0 ? (
            <div className="empty-state">
              No competitions have been added yet.
            </div>
          ) : (
            <div className="cricket-grid">

              {competitions.map((competition) => (

                <article
                  className="cricket-card"
                  key={competition._id}
                >

                  <div className="card-content">

                    <h3>
                      {competition.name}
                    </h3>

                    {competition.country && (
                      <p>
                        <strong>
                          Country:
                        </strong>{" "}
                        {competition.country}
                      </p>
                    )}

                    {competition.founded && (
                      <p>
                        <strong>
                          Founded:
                        </strong>{" "}
                        {competition.founded}
                      </p>
                    )}

                    {competition.format && (
                      <div className="card-tag">
                        {competition.format}
                      </div>
                    )}

                    {competition.description && (
                      <p className="card-description">
                        {competition.description}
                      </p>
                    )}

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        {/* ===================================================
            ACADEMIES
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>DEVELOPMENT</span>

            <h2>Cricket Academies</h2>

          </div>

          {academies.length === 0 ? (
            <div className="empty-state">
              No cricket academies have been added yet.
            </div>
          ) : (
            <div className="cricket-grid">

              {academies.map((academy) => (

                <article
                  className="cricket-card"
                  key={academy._id}
                >

                  {academy.image && (
                    <img
                      src={academy.image}
                      alt={academy.name}
                      className="academy-image"
                    />
                  )}

                  <div className="card-content">

                    <h3>
                      {academy.name}
                    </h3>

                    {(academy.city ||
                      academy.country) && (
                      <p>
                        <strong>
                          Location:
                        </strong>{" "}
                        {[
                          academy.city,
                          academy.country,
                        ]
                          .filter(Boolean)
                          .join(", ")}
                      </p>
                    )}

                    {academy.founded && (
                      <p>
                        <strong>
                          Founded:
                        </strong>{" "}
                        {academy.founded}
                      </p>
                    )}

                    {academy.description && (
                      <p className="card-description">
                        {academy.description}
                      </p>
                    )}

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        {/* ===================================================
            ACHIEVEMENTS
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>LEGACY</span>

            <h2>Major Achievements</h2>

          </div>

          {achievements.length === 0 ? (
            <div className="empty-state">
              No achievements have been added yet.
            </div>
          ) : (
            <div className="timeline">

              {achievements.map((achievement) => (

                <article
                  className="timeline-item"
                  key={achievement._id}
                >

                  <div className="timeline-year">
                    {achievement.year || "—"}
                  </div>

                  <div className="timeline-content">

                    <h3>
                      {achievement.title}
                    </h3>

                    {achievement.teamOrPlayer && (
                      <p className="card-meta">
                        {achievement.teamOrPlayer}
                      </p>
                    )}

                    {achievement.description && (
                      <p>
                        {achievement.description}
                      </p>
                    )}

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

        {/* ===================================================
            HISTORY
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>HISTORY</span>

            <h2>History of Cricket</h2>

          </div>

          {history.length === 0 ? (
            <div className="empty-state">
              No cricket history has been added yet.
            </div>
          ) : (
            <div className="history-list">

              {history.map((item) => (

                <article
                  className="history-card"
                  key={item._id}
                >

                  <span className="history-period">
                    {item.period}
                  </span>

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.details}
                  </p>

                </article>

              ))}

            </div>
          )}

        </section>

        {/* ===================================================
            RECORDS
        =================================================== */}

        <section className="cricket-section">

          <div className="section-heading">

            <span>RECORDS</span>

            <h2>Cricket Records</h2>

          </div>

          {records.length === 0 ? (
            <div className="empty-state">
              No cricket records have been added yet.
            </div>
          ) : (
            <div className="cricket-grid">

              {records.map((record) => (

                <article
                  className="cricket-card record-card"
                  key={record._id}
                >

                  <div className="card-content">

                    <h3>
                      {record.title}
                    </h3>

                    <div className="record-value">
                      {record.value}
                    </div>

                    <p>
                      <strong>
                        Holder:
                      </strong>{" "}
                      {record.recordHolder}
                    </p>

                    {record.year && (
                      <p>
                        <strong>
                          Year:
                        </strong>{" "}
                        {record.year}
                      </p>
                    )}

                  </div>

                </article>

              ))}

            </div>
          )}

        </section>

      </main>

    </div>
  );
}