import "./Swimming.css";

function Swimming() {
  return (
    <div className="swimming-admin">
      <div className="admin-header">
        <h1>Swimming Management</h1>
        <p>Add and manage swimming information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Swimming" />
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
          <textarea placeholder="Enter swimming description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Swimmers</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Swimmer Name</label>
            <input type="text" placeholder="Enter swimmer name" />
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
            <label>Swimming Style</label>
            <input type="text" placeholder="Enter style" />
          </div>
          <div className="form-group">
            <label>Event</label>
            <input type="text" placeholder="Enter event" />
          </div>
          <div className="form-group">
            <label>Personal Best</label>
            <input type="text" placeholder="Enter personal best" />
          </div>
          <div className="form-group">
            <label>Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Biography</label>
          <textarea placeholder="Enter swimmer biography"></textarea>
        </div>
        <button className="add-btn">+ Add Swimmer</button>
      </section>

      <section className="form-section">
        <h2>Swimming Events</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Event Name</label>
            <input type="text" placeholder="Enter event name" />
          </div>
          <div className="form-group">
            <label>Stroke</label>
            <input type="text" placeholder="Enter stroke" />
          </div>
          <div className="form-group">
            <label>Distance</label>
            <input type="text" placeholder="Enter distance" />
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
            <label>Category</label>
            <input type="text" placeholder="Enter category" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter event description"></textarea>
        </div>
        <button className="add-btn">+ Add Event</button>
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
            <label>Coach</label>
            <input type="text" placeholder="Enter coach name" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter team description"></textarea>
        </div>
        <button className="add-btn">+ Add Team</button>
      </section>
    </div>
  );
}

export default Swimming;
