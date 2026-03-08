import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { createTeam } from "../firebase/firestore";

function TeamSetupPage() {
  const { user } = useAuth();
  const [teamName, setTeamName] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleCreateTeam(e) {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      await createTeam({
        name: teamName,
        ownerUid: user.uid,
      });

      setSuccessMessage("Team created successfully.");
      setTeamName("");
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>Set Up Your Team</h1>
      <p>Create your first team to start tracking scrims.</p>

      <form onSubmit={handleCreateTeam} style={{ display: "grid", gap: "1rem", maxWidth: "420px" }}>
        <input
          type="text"
          placeholder="Team name"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Team"}
        </button>
      </form>

      {successMessage && (
        <p style={{ marginTop: "1rem", color: "lightgreen" }}>{successMessage}</p>
      )}

      {errorMessage && (
        <p style={{ marginTop: "1rem", color: "tomato" }}>{errorMessage}</p>
      )}
    </div>
  );
}

export default TeamSetupPage;