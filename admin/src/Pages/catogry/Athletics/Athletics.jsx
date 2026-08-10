import "./Athletics.css";

function Athletics() {
  return (
    <div className="athletics-admin">
      <div className="admin-header">
        <h1>Athletics Management</h1>
        <p>Add and manage athletics information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Athletics" />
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
          <textarea placeholder="Enter athletics description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Athletes</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Athlete Name</label>
            <input type="text" placeholder="Enter athlete name" />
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
            <label>Event</label>
            <input type="text" placeholder="Enter event" />
          </div>
          <div className="form-group">
            <label>Discipline</label>
            <input type="text" placeholder="Enter discipline" />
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
          <textarea placeholder="Enter athlete biography"></textarea>
        </div>
        <button className="add-btn">+ Add Athlete</button>
      </section>

      <section className="form-section">
        <h2>Events</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Event Name</label>
            <input type="text" placeholder="Enter event name" />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input type="text" placeholder="Enter category" />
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
            <label>Distance / Type</label>
            <input type="text" placeholder="Enter distance or type" />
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
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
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

export default Athletics;
