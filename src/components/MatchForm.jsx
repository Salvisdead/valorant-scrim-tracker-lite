import { useState } from "react";
import { createMatch } from "../firebase/firestore";

function MatchForm({ teamId, onMatchSaved }) {
  const [formData, setFormData] = useState({
    date: "",
    map: "",
    opponent: "",
    score: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      if (!teamId) {
        throw new Error("No team selected.");
      }

      const [scoreForText, scoreAgainstText] = formData.score.split("-");
      const scoreFor = Number(scoreForText);
      const scoreAgainst = Number(scoreAgainstText);

      if (Number.isNaN(scoreFor) || Number.isNaN(scoreAgainst)) {
        throw new Error("Score must be in format like 13-9");
      }

      const result = scoreFor > scoreAgainst ? "win" : "loss";

      await createMatch(teamId, {
        date: formData.date,
        map: formData.map.trim(),
        opponent: formData.opponent.trim(),
        score: formData.score.trim(),
        scoreFor,
        scoreAgainst,
        result,
        notes: formData.notes.trim(),
      });

      setSuccessMessage("Match saved successfully.");
      setFormData({
        date: "",
        map: "",
        opponent: "",
        score: "",
        notes: "",
      });

      if (onMatchSaved) {
        await onMatchSaved();
      }
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  if (!teamId) {
    return (
      <div>
        <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.35rem" }}>Add Scrim Match</h2>
        <p style={{ margin: 0, color: "#cfcfcf" }}>No team selected yet.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.35rem" }}>Add Scrim Match</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "0.85rem" }}>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="map"
          placeholder="Map (e.g. Ascent)"
          value={formData.map}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="opponent"
          placeholder="Opponent"
          value={formData.opponent}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="score"
          placeholder="Score (e.g. 13-9)"
          value={formData.score}
          onChange={handleChange}
          required
        />

        <textarea
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
          rows="5"
        />

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Match"}
        </button>
      </form>

      {successMessage && (
        <p style={{ margin: "0.85rem 0 0 0", color: "lightgreen" }}>{successMessage}</p>
      )}

      {errorMessage && (
        <p style={{ margin: "0.85rem 0 0 0", color: "tomato" }}>{errorMessage}</p>
      )}
    </div>
  );
}

export default MatchForm;