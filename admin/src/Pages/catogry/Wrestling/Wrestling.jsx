import "./Wrestling.css";

function Wrestling() {
  return (
    <div className="wrestling-admin">
      <div className="admin-header">
        <h1>Wrestling Management</h1>
        <p>Add and manage wrestling information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Wrestling" />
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
          <textarea placeholder="Enter wrestling description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Wrestlers</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Wrestler Name</label>
            <input type="text" placeholder="Enter wrestler name" />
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
            <label>Weight Category</label>
            <input type="text" placeholder="Enter weight category" />
          </div>
          <div className="form-group">
            <label>Style</label>
            <input type="text" placeholder="Enter style" />
          </div>
          <div className="form-group">
            <label>Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Biography</label>
          <textarea placeholder="Enter wrestler biography"></textarea>
        </div>
        <button className="add-btn">+ Add Wrestler</button>
      </section>

      <section className="form-section">
        <h2>Weight Categories</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Category Name</label>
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
            <label>Weight Limit</label>
            <input type="text" placeholder="Enter weight limit" />
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea placeholder="Enter category description"></textarea>
        </div>
        <button className="add-btn">+ Add Category</button>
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
            <label>Year</label>
            <input type="text" placeholder="Enter year" />
          </div>
          <div className="form-group">
            <label>Organizer</label>
            <input type="text" placeholder="Enter organizer" />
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

export default Wrestling;
