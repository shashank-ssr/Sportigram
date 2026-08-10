import "./Badminton.css";

function Badminton() {
  return (
    <div className="badminton-admin">
      <div className="admin-header">
        <h1>Badminton Management</h1>
        <p>Add and manage badminton information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Badminton" />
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
          <textarea placeholder="Enter badminton description"></textarea>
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
            <label>Gender</label>
            <select>
              <option value="">Select gender</option>
              <option>Men</option>
              <option>Women</option>
            </select>
          </div>
          <div className="form-group">
            <label>Playing Style</label>
            <input type="text" placeholder="Enter playing style" />
          </div>
          <div className="form-group">
            <label>Singles / Doubles</label>
            <input type="text" placeholder="Enter category" />
          </div>
          <div className="form-group">
            <label>World Ranking</label>
            <input type="text" placeholder="Enter ranking" />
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
            <label>Head Coach</label>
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
        <h2>Tournaments</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Tournament Name</label>
            <input type="text" placeholder="Enter tournament name" />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" placeholder="Enter location" />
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
            <label>Category</label>
            <input type="text" placeholder="Enter category" />
          </div>
          <div className="form-group">
            <label>Surface / Court Type</label>
            <input type="text" placeholder="Enter court type" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter tournament description"></textarea>
        </div>
        <button className="add-btn">+ Add Tournament</button>
      </section>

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
            <label>Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter academy description"></textarea>
        </div>
        <button className="add-btn">+ Add Academy</button>
      </section>
    </div>
  );
}

export default Badminton;
