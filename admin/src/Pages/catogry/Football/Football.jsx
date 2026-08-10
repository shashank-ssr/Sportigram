import "./Football.css";

function Football() {
  return (
    <div className="football">
      <h1>Football Management</h1>

      {/* Basic Information */}
      <section>
        <h2>Basic Information</h2>

        <input type="text" placeholder="Sport Name" />
        <input type="text" placeholder="Governing Body" />
        <input type="text" placeholder="International Governing Body" />
        <input type="text" placeholder="Origin" />

        <textarea placeholder="Description"></textarea>
      </section>

      {/* Players */}
      <section>
        <h2>Players</h2>

        <input type="text" placeholder="Player Name" />
        <input type="text" placeholder="Nationality" />
        <input type="text" placeholder="Position" />
        <input type="text" placeholder="Current Club" />
        <input type="text" placeholder="Date of Birth" />
        <input type="file" />

        <textarea placeholder="Player Biography"></textarea>

        <button>+ Add Player</button>
      </section>

      {/* Teams / Clubs */}
      <section>
        <h2>Teams / Clubs</h2>

        <input type="text" placeholder="Club / Team Name" />
        <input type="text" placeholder="Country" />
        <input type="text" placeholder="Founded" />
        <input type="text" placeholder="Home Stadium" />
        <input type="text" placeholder="Manager" />
        <input type="file" />

        <textarea placeholder="Team Description"></textarea>

        <button>+ Add Team</button>
      </section>

      {/* Leagues */}
      <section>
        <h2>Leagues / Tournaments</h2>

        <input type="text" placeholder="League Name" />
        <input type="text" placeholder="Country" />
        <input type="text" placeholder="Founded" />
        <input type="text" placeholder="Number of Teams" />
        <input type="text" placeholder="Format" />

        <textarea placeholder="League Description"></textarea>

        <button>+ Add League</button>
      </section>

      {/* Academies */}
      <section>
        <h2>Academies</h2>

        <input type="text" placeholder="Academy Name" />
        <input type="text" placeholder="City" />
        <input type="text" placeholder="Country" />
        <input type="text" placeholder="Founded" />
        <input type="file" />

        <textarea placeholder="Academy Description"></textarea>

        <button>+ Add Academy</button>
      </section>

      {/* Achievements */}
      <section>
        <h2>Achievements</h2>

        <input type="text" placeholder="Achievement Title" />
        <input type="text" placeholder="Year" />
        <input type="text" placeholder="Team / Player" />

        <textarea placeholder="Achievement Details"></textarea>

        <button>+ Add Achievement</button>
      </section>

      {/* History */}
      <section>
        <h2>History</h2>

        <input type="text" placeholder="Year / Period" />
        <input type="text" placeholder="Title" />

        <textarea placeholder="Historical Details"></textarea>

        <button>+ Add History</button>
      </section>

      {/* Records */}
      <section>
        <h2>Records</h2>

        <input type="text" placeholder="Record Title" />
        <input type="text" placeholder="Record Holder" />
        <input type="text" placeholder="Record Value" />
        <input type="text" placeholder="Year" />

        <button>+ Add Record</button>
      </section>

      <button className="save-btn">
        Save Football Information
      </button>
    </div>
  );
}

export default Football;