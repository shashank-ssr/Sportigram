import "./Boxing.css";

function Boxing() {
  return (
    <div className="boxing-admin">
      <div className="admin-header">
        <h1>Boxing Management</h1>
        <p>Add and manage boxing information</p>
      </div>

      <section className="form-section">
        <h2>Basic Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Sport Name</label>
            <input type="text" placeholder="Boxing" />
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
          <textarea placeholder="Enter boxing description"></textarea>
        </div>
      </section>

      <section className="form-section">
        <h2>Boxers</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Boxer Name</label>
            <input type="text" placeholder="Enter boxer name" />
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
            <label>Boxing Style</label>
            <input type="text" placeholder="Enter boxing style" />
          </div>
          <div className="form-group">
            <label>Wins</label>
            <input type="text" placeholder="Enter wins" />
          </div>
          <div className="form-group">
            <label>Losses</label>
            <input type="text" placeholder="Enter losses" />
          </div>
          <div className="form-group">
            <label>Image</label>
            <input type="file" />
          </div>
        </div>
        <div className="form-group">
          <label>Biography</label>
          <textarea placeholder="Enter boxer biography"></textarea>
        </div>
        <button className="add-btn">+ Add Boxer</button>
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

export default Boxing;
