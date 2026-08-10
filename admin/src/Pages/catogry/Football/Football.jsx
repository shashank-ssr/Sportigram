import "./Football.css";

const Field = ({ label, type = "text", placeholder }) => <div className="form-group"><label>{label}</label><input type={type} placeholder={placeholder} /></div>;
const TextArea = ({ label, placeholder }) => <div className="form-group"><label>{label}</label><textarea placeholder={placeholder} /></div>;

function Football() {
  return <div className="football-admin">
    <div className="admin-header"><h1>Football Management</h1><p>Add and manage football information</p></div>
    <section className="form-section"><h2>Basic Information</h2><div className="form-grid"><Field label="Sport Name" placeholder="Sport Name" /><Field label="Governing Body" placeholder="Governing Body" /><Field label="International Governing Body" placeholder="International Governing Body" /><Field label="Origin" placeholder="Origin" /></div><TextArea label="Description" placeholder="Description" /></section>
    <section className="form-section"><h2>Players</h2><div className="form-grid"><Field label="Player Name" placeholder="Player Name" /><Field label="Nationality" placeholder="Nationality" /><Field label="Position" placeholder="Position" /><Field label="Current Club" placeholder="Current Club" /><Field label="Date of Birth" placeholder="Date of Birth" /><Field label="Profile Image" type="file" /></div><TextArea label="Player Biography" placeholder="Player Biography" /><button className="add-btn">+ Add Player</button></section>
    <section className="form-section"><h2>Teams / Clubs</h2><div className="form-grid"><Field label="Club / Team Name" placeholder="Club / Team Name" /><Field label="Country" placeholder="Country" /><Field label="Founded" placeholder="Founded" /><Field label="Home Stadium" placeholder="Home Stadium" /><Field label="Manager" placeholder="Manager" /><Field label="Team Logo" type="file" /></div><TextArea label="Team Description" placeholder="Team Description" /><button className="add-btn">+ Add Team</button></section>
    <section className="form-section"><h2>Leagues / Tournaments</h2><div className="form-grid"><Field label="League Name" placeholder="League Name" /><Field label="Country" placeholder="Country" /><Field label="Founded" placeholder="Founded" /><Field label="Number of Teams" placeholder="Number of Teams" /><Field label="Format" placeholder="Format" /></div><TextArea label="League Description" placeholder="League Description" /><button className="add-btn">+ Add League</button></section>
    <section className="form-section"><h2>Academies</h2><div className="form-grid"><Field label="Academy Name" placeholder="Academy Name" /><Field label="City" placeholder="City" /><Field label="Country" placeholder="Country" /><Field label="Founded" placeholder="Founded" /><Field label="Academy Image" type="file" /></div><TextArea label="Academy Description" placeholder="Academy Description" /><button className="add-btn">+ Add Academy</button></section>
    <section className="form-section"><h2>Achievements</h2><div className="form-grid"><Field label="Achievement Title" placeholder="Achievement Title" /><Field label="Year" placeholder="Year" /><Field label="Team / Player" placeholder="Team / Player" /></div><TextArea label="Achievement Details" placeholder="Achievement Details" /><button className="add-btn">+ Add Achievement</button></section>
    <section className="form-section"><h2>History</h2><div className="form-grid"><Field label="Year / Period" placeholder="Year / Period" /><Field label="Title" placeholder="Title" /></div><TextArea label="Historical Details" placeholder="Historical Details" /><button className="add-btn">+ Add History</button></section>
    <section className="form-section"><h2>Records</h2><div className="form-grid"><Field label="Record Title" placeholder="Record Title" /><Field label="Record Holder" placeholder="Record Holder" /><Field label="Record Value" placeholder="Record Value" /><Field label="Year" placeholder="Year" /></div><button className="add-btn">+ Add Record</button></section>
    <div className="save-container"><button className="save-btn">Save Football Information</button></div>
  </div>;
}

export default Football;
