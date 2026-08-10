import "./Hockey.css";

function Hockey() {
  return (
    <div className="hockey-admin">
      <div className="admin-header">
        <h1>Hockey Management</h1>
        <p>Add and manage hockey information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Hockey" />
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
          <div className="form-group">
            <label>Logo / Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter hockey description"></textarea>
        </div>
      </section>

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
            <label>Position</label>
            <input type="text" placeholder="Enter position" />
          </div>
          <div className="form-group">
            <label>Jersey Number</label>
            <input type="text" placeholder="Enter jersey number" />
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="text" placeholder="Enter date of birth" />
          </div>
          <div className="form-group">
            <label>Team</label>
            <input type="text" placeholder="Enter team" />
          </div>
          <div className="form-group">
            <label>Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Biography</label>
          <textarea placeholder="Enter player biography"></textarea>
        </div>
        <button className="add-btn">+ Add Player</button>
      </section>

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
            <label>Coach</label>
            <input type="text" placeholder="Enter coach name" />
          </div>
          <div className="form-group">
            <label>Logo</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter team description"></textarea>
        </div>
        <button className="add-btn">+ Add Team</button>
      </section>

      <section className="form-section">
        <h2>Leagues</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>League Name</label>
            <input type="text" placeholder="Enter league name" />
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
            <input type="text" placeholder="Enter format" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter league description"></textarea>
        </div>
        <button className="add-btn">+ Add League</button>
      </section>

      <section className="form-section">
        <h2>Tournaments</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Tournament Name</label>
            <input type="text" placeholder="Enter tournament name" />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="Enter country" />
          </div>
          <div className="form-group">
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
          </div>
          <div className="form-group">
            <label>Venue</label>
            <input type="text" placeholder="Enter venue" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter tournament description"></textarea>
        </div>
        <button className="add-btn">+ Add Tournament</button>
      </section>
    </div>
  );
}

export default Hockey;
