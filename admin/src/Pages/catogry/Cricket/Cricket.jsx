import "./Cricket.css";

function Cricket() {
  return (
    <div className="cricket-admin">
      <div className="admin-header">
        <h1>Cricket Management</h1>
        <p>Add and manage cricket information</p>
      </div>

      {/* BASIC INFORMATION */}
      <section className="form-section">
        <h2>Basic Information</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Cricket" />
          </div>

          <div className="form-group">
            <label>Governing Body</label>
            <input type="text" placeholder="Enter governing body" />
          </div>

          <div className="form-group">
            <label>International Governing Body</label>
            <input type="text" placeholder="Enter international body" />
          </div>

          <div className="form-group">
            <label>Origin</label>
            <input type="text" placeholder="Enter origin" />
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter cricket description"></textarea>
        </div>
      </section>

      {/* PLAYERS */}
      <section className="form-section">
        <h2>Players</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Player Name</label>
            <input type="text" placeholder="Enter player name" />
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="Enter country" />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select>
              <option value="">Select role</option>
              <option>Batsman</option>
              <option>Bowler</option>
              <option>All-Rounder</option>
              <option>Wicket-Keeper</option>
            </select>
          </div>

          <div className="form-group">
            <label>Batting Style</label>
            <input type="text" placeholder="e.g. Right Handed" />
          </div>

          <div className="form-group">
            <label>Bowling Style</label>
            <input type="text" placeholder="e.g. Right Arm Fast" />
          </div>

          <div className="form-group">
            <label>Profile Image</label>
            <input type="file" />
          </div>
        </div>

        <div className="form-group">
          <label>Player Biography</label>
          <textarea placeholder="Enter player biography"></textarea>
        </div>

        <button className="add-btn">+ Add Player</button>
      </section>

      {/* TEAMS */}
      <section className="form-section">
        <h2>Teams</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Team Name</label>
            <input type="text" placeholder="Enter team name" />
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="Enter country" />
          </div>

          <div className="form-group">
            <label>Founded</label>
            <input type="text" placeholder="Enter year" />
          </div>

          <div className="form-group">
            <label>Home Ground</label>
            <input type="text" placeholder="Enter home ground" />
          </div>

          <div className="form-group">
            <label>Team Logo</label>
            <input type="file" />
          </div>
        </div>

        <div className="form-group">
          <label>Team Description</label>
          <textarea placeholder="Enter team description"></textarea>
        </div>

        <button className="add-btn">+ Add Team</button>
      </section>

      {/* LEAGUES */}
      <section className="form-section">
        <h2>Leagues / Tournaments</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>League / Tournament Name</label>
            <input type="text" placeholder="Enter name" />
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="Enter country" />
          </div>

          <div className="form-group">
            <label>Founded</label>
            <input type="text" placeholder="Enter year" />
          </div>

          <div className="form-group">
            <label>Format</label>
            <input type="text" placeholder="e.g. T20, ODI, Test" />
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter tournament description"></textarea>
        </div>

        <button className="add-btn">+ Add League</button>
      </section>

      {/* ACADEMIES */}
      <section className="form-section">
        <h2>Academies</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Academy Name</label>
            <input type="text" placeholder="Enter academy name" />
          </div>

          <div className="form-group">
            <label>City</label>
            <input type="text" placeholder="Enter city" />
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="Enter country" />
          </div>

          <div className="form-group">
            <label>Founded</label>
            <input type="text" placeholder="Enter year" />
          </div>

          <div className="form-group">
            <label>Academy Image</label>
            <input type="file" />
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter academy description"></textarea>
        </div>

        <button className="add-btn">+ Add Academy</button>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="form-section">
        <h2>Achievements</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Achievement Title</label>
            <input type="text" placeholder="Enter achievement" />
          </div>

          <div className="form-group">
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
          </div>

          <div className="form-group">
            <label>Team / Player</label>
            <input type="text" placeholder="Enter team or player" />
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter achievement details"></textarea>
        </div>

        <button className="add-btn">+ Add Achievement</button>
      </section>

      {/* HISTORY */}
      <section className="form-section">
        <h2>History</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Year / Period</label>
            <input type="text" placeholder="Enter year or period" />
          </div>

          <div className="form-group">
            <label>Title</label>
            <input type="text" placeholder="Enter title" />
          </div>
        </div>

        <div className="form-group">
          <label>History Details</label>
          <textarea placeholder="Enter historical information"></textarea>
        </div>

        <button className="add-btn">+ Add History</button>
      </section>

      {/* RECORDS */}
      <section className="form-section">
        <h2>Records</h2>

        <div className="form-grid">
          <div className="form-group">
            <label>Record Title</label>
            <input type="text" placeholder="Enter record" />
          </div>

          <div className="form-group">
            <label>Record Holder</label>
            <input type="text" placeholder="Enter player/team" />
          </div>

          <div className="form-group">
            <label>Record Value</label>
            <input type="text" placeholder="Enter value" />
          </div>

          <div className="form-group">
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
          </div>
        </div>

        <button className="add-btn">+ Add Record</button>
      </section>

      <div className="save-container">
        <button className="save-btn">Save Cricket Information</button>
      </div>
    </div>
  );
}

export default Cricket;