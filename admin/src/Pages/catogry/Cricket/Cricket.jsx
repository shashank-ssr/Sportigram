
import { useEffect, useState } from "react";
import api from "../../../services/api";
import "./Cricket.css";

function Cricket() {
  // =========================================================
  // SPORT / BASIC INFORMATION
  // =========================================================

  const [sportId, setSportId] = useState(null);

  const [sport, setSport] = useState({
    name: "Cricket",
    governingBody: "",
    internationalGoverningBody: "",
    origin: "",
    description: "",
  });

  const [sportLoading, setSportLoading] = useState(false);
  const [sportLoadingInitial, setSportLoadingInitial] = useState(true);

  // =========================================================
  // PLAYER
  // =========================================================

  const [player, setPlayer] = useState({
    name: "",
    country: "",
    role: "",
    battingStyle: "",
    bowlingStyle: "",
    profileImage: null,
    biography: "",
  });

  const [playerLoading, setPlayerLoading] = useState(false);

  // =========================================================
  // TEAM
  // =========================================================

  const [team, setTeam] = useState({
    name: "",
    country: "",
    founded: "",
    homeGround: "",
    logo: null,
    description: "",
  });

  const [teamLoading, setTeamLoading] = useState(false);

  // =========================================================
  // COMPETITION
  // =========================================================

  const [competition, setCompetition] = useState({
    name: "",
    country: "",
    founded: "",
    format: "",
    description: "",
  });

  const [competitionLoading, setCompetitionLoading] =
    useState(false);

  // =========================================================
  // ACADEMY
  // =========================================================

  const [academy, setAcademy] = useState({
    name: "",
    city: "",
    country: "",
    founded: "",
    image: null,
    description: "",
  });

  const [academyLoading, setAcademyLoading] = useState(false);

  // =========================================================
  // ACHIEVEMENT
  // =========================================================

  const [achievement, setAchievement] = useState({
    title: "",
    year: "",
    teamOrPlayer: "",
    description: "",
  });

  const [achievementLoading, setAchievementLoading] =
    useState(false);

  // =========================================================
  // HISTORY
  // =========================================================

  const [history, setHistory] = useState({
    period: "",
    title: "",
    details: "",
  });

  const [historyLoading, setHistoryLoading] =
    useState(false);

  // =========================================================
  // RECORD
  // =========================================================

  const [record, setRecord] = useState({
    title: "",
    recordHolder: "",
    value: "",
    year: "",
  });

  const [recordLoading, setRecordLoading] = useState(false);

  // =========================================================
  // HELPERS
  // =========================================================

  const getResponseData = (response) => {
    if (!response) return null;

    // Handles:
    // { _id: ... }
    // { data: { _id: ... } }
    // { success: true, data: { _id: ... } }
    // { success: true, sport: { _id: ... } }

    if (response.data?.data) {
      return response.data.data;
    }

    if (response.data?.sport) {
      return response.data.sport;
    }

    return response.data;
  };

  const getArrayData = (response) => {
    if (!response?.data) return [];

    if (Array.isArray(response.data)) {
      return response.data;
    }

    if (Array.isArray(response.data.data)) {
      return response.data.data;
    }

    if (Array.isArray(response.data.sports)) {
      return response.data.sports;
    }

    return [];
  };

  const getErrorMessage = (error, fallback) => {
    return (
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      fallback
    );
  };

  // =========================================================
  // LOAD CRICKET
  // =========================================================

  useEffect(() => {
    loadCricket();
  }, []);

  const loadCricket = async () => {
    setSportLoadingInitial(true);

    try {
      let cricket = null;

      // -------------------------------------------------------
      // 1. Try the direct cricket endpoint
      // -------------------------------------------------------

      try {
        const response = await api.get("/sports/cricket");

        cricket = getResponseData(response);
      } catch (directError) {
        console.log(
          "GET /sports/cricket unavailable. Trying /sports..."
        );

        // -----------------------------------------------------
        // 2. Fallback to GET /sports
        // -----------------------------------------------------

        try {
          const response = await api.get("/sports");

          const sports = getArrayData(response);

          cricket = sports.find(
            (item) =>
              item?.slug?.toLowerCase() === "cricket" ||
              item?.name?.toLowerCase() === "cricket"
          );
        } catch (listError) {
          console.error(
            "Unable to load sports list:",
            listError
          );
        }
      }

      // -------------------------------------------------------
      // 3. Cricket exists
      // -------------------------------------------------------

      if (cricket?._id) {
        setSportId(cricket._id);

        setSport({
          name: cricket.name || "Cricket",

          governingBody:
            cricket.sportData?.governingBody || "",

          internationalGoverningBody:
            cricket.sportData?.internationalGoverningBody || "",

          origin:
            cricket.sportData?.origin || "",

          description:
            cricket.description || "",
        });

        console.log(
          "Cricket loaded successfully:",
          cricket._id
        );
      } else {
        // -----------------------------------------------------
        // 4. Cricket does not exist yet.
        // -----------------------------------------------------

        console.log(
          "Cricket information has not been created yet."
        );

        setSportId(null);

        setSport({
          name: "Cricket",
          governingBody: "",
          internationalGoverningBody: "",
          origin: "",
          description: "",
        });
      }
    } catch (error) {
      console.error(
        "Load cricket error:",
        error
      );
    } finally {
      setSportLoadingInitial(false);
    }
  };

  // =========================================================
  // SPORT INPUT HANDLER
  // =========================================================

  const handleSportChange = (e) => {
    const { name, value } = e.target;

    setSport((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // SAVE SPORT
  // =========================================================

  const saveSport = async () => {
    if (!sport.name.trim()) {
      alert("Sport name is required.");
      return;
    }

    try {
      setSportLoading(true);

      const data = {
        name: sport.name.trim(),

        slug: sport.name
          .toLowerCase()
          .trim()
          .replace(/\s+/g, "-"),

        description: sport.description.trim(),

        sportData: {
          governingBody:
            sport.governingBody.trim(),

          internationalGoverningBody:
            sport.internationalGoverningBody.trim(),

          origin: sport.origin.trim(),
        },
      };

      let response;

      // -------------------------------------------------------
      // EXISTING SPORT
      // -------------------------------------------------------

      if (sportId) {
        try {
          response = await api.put(
            `/sports/${sportId}`,
            data
          );
        } catch (updateError) {
          // If backend does not have PUT /sports/:id,
          // do not silently create a duplicate.
          console.error(
            "Sport update endpoint failed:",
            updateError
          );

          if (updateError.response?.status === 404) {
            alert(
              "Cricket already exists, but the backend does not provide the update endpoint /sports/:id. Please check your backend sports routes."
            );
            return;
          }

          throw updateError;
        }
      }

      // -------------------------------------------------------
      // NEW SPORT
      // -------------------------------------------------------

      else {
        response = await api.post(
          "/sports",
          data
        );
      }

      const savedSport = getResponseData(response);

      const savedSportId =
        savedSport?._id ||
        savedSport?.id;

      if (!savedSportId) {
        console.error(
          "Unexpected save response:",
          response.data
        );

        alert(
          "Sport was processed, but the backend did not return a sport ID."
        );

        return;
      }

      setSportId(savedSportId);

      alert(
        "Cricket information saved successfully!"
      );

      console.log(
        "Cricket saved with ID:",
        savedSportId
      );
    } catch (error) {
      console.error(
        "Save sport error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to save cricket information."
        )
      );
    } finally {
      setSportLoading(false);
    }
  };

  // =========================================================
  // PLAYER HANDLER
  // =========================================================

  const handlePlayerChange = (e) => {
    const { name, value, files } = e.target;

    setPlayer((prev) => ({
      ...prev,
      [name]: files
        ? files[0]
        : value,
    }));
  };

  // =========================================================
  // ADD PLAYER
  // =========================================================

  const addPlayer = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (
      !player.name.trim() ||
      !player.country.trim() ||
      !player.role
    ) {
      alert(
        "Please enter player name, country and role."
      );
      return;
    }

    try {
      setPlayerLoading(true);

      const data = {
        sport: sportId,

        name: player.name.trim(),

        country: player.country.trim(),

        role: player.role,

        biography:
          player.biography.trim(),

        sportData: {
          battingStyle:
            player.battingStyle.trim(),

          bowlingStyle:
            player.bowlingStyle.trim(),
        },
      };

      const response = await api.post(
        "/players",
        data
      );

      console.log(
        "Player created:",
        response.data
      );

      alert(
        `${player.name} added successfully!`
      );

      setPlayer({
        name: "",
        country: "",
        role: "",
        battingStyle: "",
        bowlingStyle: "",
        profileImage: null,
        biography: "",
      });
    } catch (error) {
      console.error(
        "Add player error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add player."
        )
      );
    } finally {
      setPlayerLoading(false);
    }
  };

  // =========================================================
  // TEAM HANDLER
  // =========================================================

  const handleTeamChange = (e) => {
    const { name, value, files } = e.target;

    setTeam((prev) => ({
      ...prev,
      [name]: files
        ? files[0]
        : value,
    }));
  };

  // =========================================================
  // ADD TEAM
  // =========================================================

  const addTeam = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (!team.name.trim()) {
      alert("Team name is required.");
      return;
    }

    try {
      setTeamLoading(true);

      const data = {
        sport: sportId,

        name: team.name.trim(),

        country: team.country.trim(),

        founded: team.founded
          ? Number(team.founded)
          : undefined,

        homeGround:
          team.homeGround.trim(),

        description:
          team.description.trim(),
      };

      const response = await api.post(
        "/teams",
        data
      );

      console.log(
        "Team created:",
        response.data
      );

      alert(
        `${team.name} added successfully!`
      );

      setTeam({
        name: "",
        country: "",
        founded: "",
        homeGround: "",
        logo: null,
        description: "",
      });
    } catch (error) {
      console.error(
        "Add team error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add team."
        )
      );
    } finally {
      setTeamLoading(false);
    }
  };

  // =========================================================
  // COMPETITION HANDLER
  // =========================================================

  const handleCompetitionChange = (e) => {
    const { name, value } = e.target;

    setCompetition((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // ADD COMPETITION
  // =========================================================

  const addCompetition = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (!competition.name.trim()) {
      alert(
        "League / Tournament name is required."
      );
      return;
    }

    try {
      setCompetitionLoading(true);

      const data = {
        sport: sportId,

        name:
          competition.name.trim(),

        country:
          competition.country.trim(),

        founded: competition.founded
          ? Number(competition.founded)
          : undefined,

        format:
          competition.format.trim(),

        description:
          competition.description.trim(),
      };

      const response = await api.post(
        "/competitions",
        data
      );

      console.log(
        "Competition created:",
        response.data
      );

      alert(
        `${competition.name} added successfully!`
      );

      setCompetition({
        name: "",
        country: "",
        founded: "",
        format: "",
        description: "",
      });
    } catch (error) {
      console.error(
        "Add competition error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add competition."
        )
      );
    } finally {
      setCompetitionLoading(false);
    }
  };

  // =========================================================
  // ACADEMY HANDLER
  // =========================================================

  const handleAcademyChange = (e) => {
    const { name, value, files } = e.target;

    setAcademy((prev) => ({
      ...prev,
      [name]: files
        ? files[0]
        : value,
    }));
  };

  // =========================================================
  // ADD ACADEMY
  // =========================================================

  const addAcademy = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (!academy.name.trim()) {
      alert("Academy name is required.");
      return;
    }

    try {
      setAcademyLoading(true);

      const data = {
        sport: sportId,

        name:
          academy.name.trim(),

        city:
          academy.city.trim(),

        country:
          academy.country.trim(),

        founded: academy.founded
          ? Number(academy.founded)
          : undefined,

        description:
          academy.description.trim(),
      };

      const response = await api.post(
        "/academies",
        data
      );

      console.log(
        "Academy created:",
        response.data
      );

      alert(
        `${academy.name} added successfully!`
      );

      setAcademy({
        name: "",
        city: "",
        country: "",
        founded: "",
        image: null,
        description: "",
      });
    } catch (error) {
      console.error(
        "Add academy error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add academy."
        )
      );
    } finally {
      setAcademyLoading(false);
    }
  };

  // =========================================================
  // ACHIEVEMENT HANDLER
  // =========================================================

  const handleAchievementChange = (e) => {
    const { name, value } = e.target;

    setAchievement((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // ADD ACHIEVEMENT
  // =========================================================

  const addAchievement = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (!achievement.title.trim()) {
      alert(
        "Achievement title is required."
      );
      return;
    }

    try {
      setAchievementLoading(true);

      const data = {
        sport: sportId,

        title:
          achievement.title.trim(),

        year: achievement.year
          ? Number(achievement.year)
          : undefined,

        teamOrPlayer:
          achievement.teamOrPlayer.trim(),

        description:
          achievement.description.trim(),
      };

      const response = await api.post(
        "/achievements",
        data
      );

      console.log(
        "Achievement created:",
        response.data
      );

      alert(
        "Achievement added successfully!"
      );

      setAchievement({
        title: "",
        year: "",
        teamOrPlayer: "",
        description: "",
      });
    } catch (error) {
      console.error(
        "Add achievement error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add achievement."
        )
      );
    } finally {
      setAchievementLoading(false);
    }
  };

  // =========================================================
  // HISTORY HANDLER
  // =========================================================

  const handleHistoryChange = (e) => {
    const { name, value } = e.target;

    setHistory((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // ADD HISTORY
  // =========================================================

  const addHistory = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (
      !history.period.trim() ||
      !history.title.trim() ||
      !history.details.trim()
    ) {
      alert(
        "Please complete the history information."
      );
      return;
    }

    try {
      setHistoryLoading(true);

      const data = {
        sport: sportId,

        period:
          history.period.trim(),

        title:
          history.title.trim(),

        details:
          history.details.trim(),
      };

      const response = await api.post(
        "/history",
        data
      );

      console.log(
        "History created:",
        response.data
      );

      alert(
        "History information added successfully!"
      );

      setHistory({
        period: "",
        title: "",
        details: "",
      });
    } catch (error) {
      console.error(
        "Add history error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add history."
        )
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  // =========================================================
  // RECORD HANDLER
  // =========================================================

  const handleRecordChange = (e) => {
    const { name, value } = e.target;

    setRecord((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // ADD RECORD
  // =========================================================

  const addRecord = async () => {
    if (!sportId) {
      alert(
        "Please save Cricket information first."
      );
      return;
    }

    if (
      !record.title.trim() ||
      !record.recordHolder.trim() ||
      !record.value.trim()
    ) {
      alert(
        "Please complete the record information."
      );
      return;
    }

    try {
      setRecordLoading(true);

      const data = {
        sport: sportId,

        title:
          record.title.trim(),

        recordHolder:
          record.recordHolder.trim(),

        value:
          record.value.trim(),

        year: record.year
          ? Number(record.year)
          : undefined,
      };

      const response = await api.post(
        "/records",
        data
      );

      console.log(
        "Record created:",
        response.data
      );

      alert(
        "Record added successfully!"
      );

      setRecord({
        title: "",
        recordHolder: "",
        value: "",
        year: "",
      });
    } catch (error) {
      console.error(
        "Add record error:",
        error
      );

      alert(
        getErrorMessage(
          error,
          "Failed to add record."
        )
      );
    } finally {
      setRecordLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOADING
  // =========================================================

  if (sportLoadingInitial) {
    return (
      <div className="cricket-admin">
        <div className="admin-header">
          <h1>Cricket Management</h1>
          <p>
            Loading cricket information...
          </p>
        </div>
      </div>
    );
  }

  // =========================================================
  // JSX
  // =========================================================

  return (
    <div className="cricket-admin">

      <div className="admin-header">
        <h1>Cricket Management</h1>

        <p>
          Add and manage cricket information.
        </p>

        {sportId && (
          <small>
            Cricket Sport ID: {sportId}
          </small>
        )}
      </div>

      {/* =====================================================
          BASIC INFORMATION
      ===================================================== */}

      <section className="form-section">

        <h2>Basic Information</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Sport Name</label>

            <input
              type="text"
              name="name"
              value={sport.name}
              onChange={handleSportChange}
              placeholder="Cricket"
            />
          </div>

          <div className="form-group">
            <label>Governing Body</label>

            <input
              type="text"
              name="governingBody"
              value={sport.governingBody}
              onChange={handleSportChange}
              placeholder="BCCI"
            />
          </div>

          <div className="form-group">
            <label>
              International Governing Body
            </label>

            <input
              type="text"
              name="internationalGoverningBody"
              value={
                sport.internationalGoverningBody
              }
              onChange={handleSportChange}
              placeholder="International governing body"
            />
          </div>

          <div className="form-group">
            <label>Origin</label>

            <input
              type="text"
              name="origin"
              value={sport.origin}
              onChange={handleSportChange}
              placeholder="Enter origin"
            />
          </div>

        </div>

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={sport.description}
            onChange={handleSportChange}
            placeholder="Enter cricket description"
          />

        </div>

        <button
          className="save-btn"
          onClick={saveSport}
          disabled={sportLoading}
        >
          {sportLoading
            ? "Saving..."
            : sportId
              ? "Update Cricket Information"
              : "Save Cricket Information"}
        </button>

      </section>

      {/* =====================================================
          PLAYERS
      ===================================================== */}

      <section className="form-section">

        <h2>Players</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Player Name</label>

            <input
              type="text"
              name="name"
              value={player.name}
              onChange={handlePlayerChange}
              placeholder="Enter player name"
            />
          </div>

          <div className="form-group">
            <label>Country</label>

            <input
              type="text"
              name="country"
              value={player.country}
              onChange={handlePlayerChange}
              placeholder="Enter country"
            />
          </div>

          <div className="form-group">
            <label>Role</label>

            <select
              name="role"
              value={player.role}
              onChange={handlePlayerChange}
            >
              <option value="">
                Select role
              </option>

              <option value="Batsman">
                Batsman
              </option>

              <option value="Bowler">
                Bowler
              </option>

              <option value="All-Rounder">
                All-Rounder
              </option>

              <option value="Wicket-Keeper">
                Wicket-Keeper
              </option>
            </select>
          </div>

          <div className="form-group">
            <label>Batting Style</label>

            <input
              type="text"
              name="battingStyle"
              value={player.battingStyle}
              onChange={handlePlayerChange}
              placeholder="e.g. Right Handed"
            />
          </div>

          <div className="form-group">
            <label>Bowling Style</label>

            <input
              type="text"
              name="bowlingStyle"
              value={player.bowlingStyle}
              onChange={handlePlayerChange}
              placeholder="e.g. Right Arm Fast"
            />
          </div>

          <div className="form-group">
            <label>Profile Image</label>

            <input
              type="file"
              name="profileImage"
              onChange={handlePlayerChange}
              accept="image/*"
            />
          </div>

        </div>

        <div className="form-group">

          <label>Player Biography</label>

          <textarea
            name="biography"
            value={player.biography}
            onChange={handlePlayerChange}
            placeholder="Enter player biography"
          />

        </div>

        <button
          className="add-btn"
          onClick={addPlayer}
          disabled={playerLoading || !sportId}
        >
          {playerLoading
            ? "Adding Player..."
            : "+ Add Player"}
        </button>

      </section>

      {/* =====================================================
          TEAMS
      ===================================================== */}

      <section className="form-section">

        <h2>Teams</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Team Name</label>

            <input
              type="text"
              name="name"
              value={team.name}
              onChange={handleTeamChange}
              placeholder="Enter team name"
            />
          </div>

          <div className="form-group">
            <label>Country</label>

            <input
              type="text"
              name="country"
              value={team.country}
              onChange={handleTeamChange}
              placeholder="Enter country"
            />
          </div>

          <div className="form-group">
            <label>Founded</label>

            <input
              type="number"
              name="founded"
              value={team.founded}
              onChange={handleTeamChange}
              placeholder="Enter year"
            />
          </div>

          <div className="form-group">
            <label>Home Ground</label>

            <input
              type="text"
              name="homeGround"
              value={team.homeGround}
              onChange={handleTeamChange}
              placeholder="Enter home ground"
            />
          </div>

          <div className="form-group">
            <label>Team Logo</label>

            <input
              type="file"
              name="logo"
              onChange={handleTeamChange}
              accept="image/*"
            />
          </div>

        </div>

        <div className="form-group">

          <label>Team Description</label>

          <textarea
            name="description"
            value={team.description}
            onChange={handleTeamChange}
            placeholder="Enter team description"
          />

        </div>

        <button
          className="add-btn"
          onClick={addTeam}
          disabled={teamLoading || !sportId}
        >
          {teamLoading
            ? "Adding Team..."
            : "+ Add Team"}
        </button>

      </section>

      {/* =====================================================
          LEAGUES / TOURNAMENTS
      ===================================================== */}

      <section className="form-section">

        <h2>Leagues / Tournaments</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>
              League / Tournament Name
            </label>

            <input
              type="text"
              name="name"
              value={competition.name}
              onChange={handleCompetitionChange}
              placeholder="Enter name"
            />
          </div>

          <div className="form-group">
            <label>Country</label>

            <input
              type="text"
              name="country"
              value={competition.country}
              onChange={handleCompetitionChange}
              placeholder="Enter country"
            />
          </div>

          <div className="form-group">
            <label>Founded</label>

            <input
              type="number"
              name="founded"
              value={competition.founded}
              onChange={handleCompetitionChange}
              placeholder="Enter year"
            />
          </div>

          <div className="form-group">
            <label>Format</label>

            <input
              type="text"
              name="format"
              value={competition.format}
              onChange={handleCompetitionChange}
              placeholder="e.g. T20, ODI, Test"
            />
          </div>

        </div>

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={competition.description}
            onChange={handleCompetitionChange}
            placeholder="Enter tournament description"
          />

        </div>

        <button
          className="add-btn"
          onClick={addCompetition}
          disabled={
            competitionLoading || !sportId
          }
        >
          {competitionLoading
            ? "Adding League..."
            : "+ Add League"}
        </button>

      </section>

      {/* =====================================================
          ACADEMIES
      ===================================================== */}

      <section className="form-section">

        <h2>Academies</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Academy Name</label>

            <input
              type="text"
              name="name"
              value={academy.name}
              onChange={handleAcademyChange}
              placeholder="Enter academy name"
            />
          </div>

          <div className="form-group">
            <label>City</label>

            <input
              type="text"
              name="city"
              value={academy.city}
              onChange={handleAcademyChange}
              placeholder="Enter city"
            />
          </div>

          <div className="form-group">
            <label>Country</label>

            <input
              type="text"
              name="country"
              value={academy.country}
              onChange={handleAcademyChange}
              placeholder="Enter country"
            />
          </div>

          <div className="form-group">
            <label>Founded</label>

            <input
              type="number"
              name="founded"
              value={academy.founded}
              onChange={handleAcademyChange}
              placeholder="Enter year"
            />
          </div>

          <div className="form-group">
            <label>Academy Image</label>

            <input
              type="file"
              name="image"
              onChange={handleAcademyChange}
              accept="image/*"
            />
          </div>

        </div>

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={academy.description}
            onChange={handleAcademyChange}
            placeholder="Enter academy description"
          />

        </div>

        <button
          className="add-btn"
          onClick={addAcademy}
          disabled={
            academyLoading || !sportId
          }
        >
          {academyLoading
            ? "Adding Academy..."
            : "+ Add Academy"}
        </button>

      </section>

      {/* =====================================================
          ACHIEVEMENTS
      ===================================================== */}

      <section className="form-section">

        <h2>Achievements</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Achievement Title</label>

            <input
              type="text"
              name="title"
              value={achievement.title}
              onChange={handleAchievementChange}
              placeholder="Enter achievement"
            />
          </div>

          <div className="form-group">
            <label>Year</label>

            <input
              type="number"
              name="year"
              value={achievement.year}
              onChange={handleAchievementChange}
              placeholder="Enter year"
            />
          </div>

          <div className="form-group">
            <label>Team / Player</label>

            <input
              type="text"
              name="teamOrPlayer"
              value={achievement.teamOrPlayer}
              onChange={handleAchievementChange}
              placeholder="Enter team or player"
            />
          </div>

        </div>

        <div className="form-group">

          <label>Description</label>

          <textarea
            name="description"
            value={achievement.description}
            onChange={handleAchievementChange}
            placeholder="Enter achievement details"
          />

        </div>

        <button
          className="add-btn"
          onClick={addAchievement}
          disabled={
            achievementLoading || !sportId
          }
        >
          {achievementLoading
            ? "Adding Achievement..."
            : "+ Add Achievement"}
        </button>

      </section>

      {/* =====================================================
          HISTORY
      ===================================================== */}

      <section className="form-section">

        <h2>History</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Year / Period</label>

            <input
              type="text"
              name="period"
              value={history.period}
              onChange={handleHistoryChange}
              placeholder="Enter year or period"
            />
          </div>

          <div className="form-group">
            <label>Title</label>

            <input
              type="text"
              name="title"
              value={history.title}
              onChange={handleHistoryChange}
              placeholder="Enter title"
            />
          </div>

        </div>

        <div className="form-group">

          <label>History Details</label>

          <textarea
            name="details"
            value={history.details}
            onChange={handleHistoryChange}
            placeholder="Enter historical information"
          />

        </div>

        <button
          className="add-btn"
          onClick={addHistory}
          disabled={
            historyLoading || !sportId
          }
        >
          {historyLoading
            ? "Adding History..."
            : "+ Add History"}
        </button>

      </section>

      {/* =====================================================
          RECORDS
      ===================================================== */}

      <section className="form-section">

        <h2>Records</h2>

        <div className="form-grid">

          <div className="form-group">
            <label>Record Title</label>

            <input
              type="text"
              name="title"
              value={record.title}
              onChange={handleRecordChange}
              placeholder="Enter record"
            />
          </div>

          <div className="form-group">
            <label>Record Holder</label>

            <input
              type="text"
              name="recordHolder"
              value={record.recordHolder}
              onChange={handleRecordChange}
              placeholder="Enter player/team"
            />
          </div>

          <div className="form-group">
            <label>Record Value</label>

            <input
              type="text"
              name="value"
              value={record.value}
              onChange={handleRecordChange}
              placeholder="Enter value"
            />
          </div>

          <div className="form-group">
            <label>Year</label>

            <input
              type="number"
              name="year"
              value={record.year}
              onChange={handleRecordChange}
              placeholder="Enter year"
            />
          </div>

        </div>

        <button
          className="add-btn"
          onClick={addRecord}
          disabled={
            recordLoading || !sportId
          }
        >
          {recordLoading
            ? "Adding Record..."
            : "+ Add Record"}
        </button>

      </section>

    </div>
  );
}

export default Cricket;