import { useState } from "react";
import PlayerForm from "./PlayersForm";

function Players() {

  const [showForm, setShowForm] = useState(false);

  return (
    <div>

      <div className="page-header">

        <div>
          <span>CRICKET</span>
          <h1>Players</h1>
          <p>
            Manage Indian cricket player profiles.
          </p>
        </div>

        <button onClick={() => setShowForm(true)}>
          + Add Player
        </button>

      </div>

      {showForm && (
        <PlayerForm
          onClose={() => setShowForm(false)}
        />
      )}

    </div>
  );
}

export default Players;