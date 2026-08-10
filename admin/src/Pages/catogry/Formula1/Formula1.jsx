import "./Formula1.css";

function Formula1() {
  return (
    <div className="formula1-admin">
      <div className="admin-header">
        <h1>Formula 1 Management</h1>
        <p>Add and manage Formula 1 information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Formula 1" />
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
          <textarea placeholder="Enter Formula 1 description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Drivers</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Driver Name</label>
            <input type="text" placeholder="Enter driver name" />
          </div>
          <div className="form-group">
            <label>Nationality</label>
            <input type="text" placeholder="Enter nationality" />
          </div>
          <div className="form-group">
            <label>Team</label>
            <input type="text" placeholder="Enter team" />
          </div>
          <div className="form-group">
            <label>Car Number</label>
            <input type="text" placeholder="Enter car number" />
          </div>
          <div className="form-group">
            <label>Championships</label>
            <input type="text" placeholder="Enter championships" />
          </div>
          <div className="form-group">
            <label>Wins</label>
            <input type="text" placeholder="Enter wins" />
          </div>
          <div className="form-group">
            <label>Podiums</label>
            <input type="text" placeholder="Enter podiums" />
          </div>
          <div className="form-group">
            <label>Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Biography</label>
          <textarea placeholder="Enter driver biography"></textarea>
        </div>
        <button className="add-btn">+ Add Driver</button>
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
            <label>Team Principal</label>
            <input type="text" placeholder="Enter team principal" />
          </div>
          <div className="form-group">
            <label>Engine</label>
            <input type="text" placeholder="Enter engine" />
          </div>
          <div className="form-group">
            <label>Championships</label>
            <input type="text" placeholder="Enter championships" />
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
        <h2>Grand Prix</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Grand Prix Name</label>
            <input type="text" placeholder="Enter grand prix name" />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="Enter country" />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" placeholder="Enter location" />
          </div>
          <div className="form-group">
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter grand prix description"></textarea>
        </div>
        <button className="add-btn">+ Add Grand Prix</button>
      </section>
    </div>
  );
}

export default Formula1;
