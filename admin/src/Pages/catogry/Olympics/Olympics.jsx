import "./Olympics.css";

function Olympics() {
  return (
    <div className="olympics-admin">
      <div className="admin-header">
        <h1>Olympics Management</h1>
        <p>Add and manage Olympic information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Olympics" />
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
          <textarea placeholder="Enter Olympics description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Olympic Games</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Edition</label>
            <input type="text" placeholder="Enter edition" />
          </div>
          <div className="form-group">
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
          </div>
          <div className="form-group">
            <label>Host City</label>
            <input type="text" placeholder="Enter host city" />
          </div>
          <div className="form-group">
            <label>Host Country</label>
            <input type="text" placeholder="Enter host country" />
          </div>
          <div className="form-group">
            <label>Start Date</label>
            <input type="text" placeholder="Enter start date" />
          </div>
          <div className="form-group">
            <label>End Date</label>
            <input type="text" placeholder="Enter end date" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter Olympic Games description"></textarea>
        </div>
        <button className="add-btn">+ Add Olympic Games</button>
      </section>

      <section className="form-section">
        <h2>Indian Athletes</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Athlete Name</label>
            <input type="text" placeholder="Enter athlete name" />
          </div>
          <div className="form-group">
            <label>Sport</label>
            <input type="text" placeholder="Enter sport" />
          </div>
          <div className="form-group">
            <label>Event</label>
            <input type="text" placeholder="Enter event" />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="India" />
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <input type="text" placeholder="Enter date of birth" />
          </div>
          <div className="form-group">
            <label>Medal</label>
            <input type="text" placeholder="Enter medal" />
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
        <h2>Indian Teams</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Team Name</label>
            <input type="text" placeholder="Enter team name" />
          </div>
          <div className="form-group">
            <label>Sport</label>
            <input type="text" placeholder="Enter sport" />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input type="text" placeholder="India" />
          </div>
          <div className="form-group">
            <label>Event</label>
            <input type="text" placeholder="Enter event" />
          </div>
          <div className="form-group">
            <label>Coach / Manager</label>
            <input type="text" placeholder="Enter coach name" />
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

      <section className="form-section">
        <h2>Sports / Events</h2>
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
              <option>Mixed</option>
            </select>
          </div>
          <div className="form-group">
            <label>Format</label>
            <input type="text" placeholder="Enter format" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter event description"></textarea>
        </div>
        <button className="add-btn">+ Add Event</button>
      </section>
    </div>
  );
}

export default Olympics;
