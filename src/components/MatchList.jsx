function MatchList({ matches }) {
  return (
    <div>
      <h2 style={{ margin: "0 0 1rem 0", fontSize: "1.35rem" }}>Saved Matches</h2>

      {!matches.length ? (
        <p style={{ margin: 0, color: "#cfcfcf" }}>No matches saved yet.</p>
      ) : (
        <div style={{ display: "grid", gap: "0.85rem" }}>
          {matches.map((match) => (
            <div
              key={match.id}
              style={{
                border: "1px solid #333",
                borderRadius: "10px",
                padding: "0.9rem 1rem",
                background: "#1b1b1b",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                  gap: "0.75rem",
                  marginBottom: "0.75rem",
                }}
              >
                <div>
                  <strong>Date</strong>
                  <div>{match.date}</div>
                </div>

                <div>
                  <strong>Map</strong>
                  <div>{match.map}</div>
                </div>

                <div>
                  <strong>Opponent</strong>
                  <div>{match.opponent}</div>
                </div>

                <div>
                  <strong>Score</strong>
                  <div>{match.score}</div>
                </div>

                <div>
                  <strong>Result</strong>
                  <div style={{ textTransform: "capitalize" }}>{match.result}</div>
                </div>
              </div>

              <div>
                <strong>Notes</strong>
                <div>{match.notes || "No notes"}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MatchList;