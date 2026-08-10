import "./MotoGP.css";

function MotoGP() {
  return (
    <div className="motogp-admin">
      <div className="admin-header">
        <h1>MotoGP Management</h1>
        <p>Add and manage MotoGP information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="MotoGP" />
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
          <textarea placeholder="Enter MotoGP description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Riders</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Rider Name</label>
            <input type="text" placeholder="Enter rider name" />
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
            <label>Race Number</label>
            <input type="text" placeholder="Enter race number" />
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
          <textarea placeholder="Enter rider biography"></textarea>
        </div>
        <button className="add-btn">+ Add Rider</button>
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
            <label>Team Manager</label>
            <input type="text" placeholder="Enter team manager" />
          </div>
          <div className="form-group">
            <label>Manufacturer</label>
            <input type="text" placeholder="Enter manufacturer" />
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
            <label>Length</label>
            <input type="text" placeholder="Enter length" />
          </div>
          <div className="form-group">
            <label>Turns</label>
            <input type="text" placeholder="Enter turns" />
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

export default MotoGP;
