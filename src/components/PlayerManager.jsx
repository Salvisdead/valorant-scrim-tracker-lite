import { useEffect, useState } from "react";
import { createPlayer, getPlayersByTeamId } from "../firebase/firestore";

function PlayerManager({ teamId }) {
  const [players, setPlayers] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [playerRole, setPlayerRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [playersLoading, setPlayersLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function loadPlayers() {
    if (!teamId) {
      setPlayers([]);
      setPlayersLoading(false);
      return;
    }

    try {
      setPlayersLoading(true);
      const playerData = await getPlayersByTeamId(teamId);
      setPlayers(playerData);
    } catch (error) {
      console.error("Failed to load players:", error);
      setPlayers([]);
    } finally {
      setPlayersLoading(false);
    }
  }

  useEffect(() => {
    loadPlayers();
  }, [teamId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      if (!teamId) {
        throw new Error("No team selected.");
      }

      await createPlayer(teamId, {
        name: playerName.trim(),
        role: playerRole.trim(),
      });

      setSuccessMessage("Player added successfully.");
      setPlayerName("");
      setPlayerRole("");
      await loadPlayers();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.35rem" }}>Players</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.85rem", marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Player name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Role (optional)"
          value={playerRole}
          onChange={(e) => setPlayerRole(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Player"}
        </button>
      </form>

      {successMessage && (
        <p style={{ margin: "0 0 1rem 0", color: "lightgreen" }}>{successMessage}</p>
      )}

      {errorMessage && (
        <p style={{ margin: "0 0 1rem 0", color: "tomato" }}>{errorMessage}</p>
      )}

      {playersLoading ? (
        <p style={{ margin: 0 }}>Loading players...</p>
      ) : players.length === 0 ? (
        <p style={{ margin: 0, color: "#cfcfcf" }}>No players added yet.</p>
      ) : (
        <div style={{ display: "grid", gap: "0.75rem" }}>
          {players.map((player) => (
            <div
              key={player.id}
              style={{
                border: "1px solid #333",
                borderRadius: "10px",
                padding: "0.85rem 1rem",
                background: "#1b1b1b",
              }}
            >
              <div><strong>Name:</strong> {player.name}</div>
              <div><strong>Role:</strong> {player.role || "Not set"}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PlayerManager;