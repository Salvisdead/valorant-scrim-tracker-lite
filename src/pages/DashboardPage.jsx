import { useEffect, useState } from "react";
import MatchForm from "../components/MatchForm";
import MatchList from "../components/MatchList";
import MatchFilters from "../components/MatchFilters";
import PlayerManager from "../components/PlayerManager";
import { getMatchesByTeamId } from "../firebase/firestore";
import {
  calculateBasicStats,
  getLastTenResults,
  calculateMapWinRates,
} from "../lib/stats";

function DashboardPage({ team }) {
  const [matches, setMatches] = useState([]);
  const [matchesLoading, setMatchesLoading] = useState(true);
  const [filters, setFilters] = useState({
    map: "",
    opponent: "",
    startDate: "",
    endDate: "",
  });

  async function loadMatches() {
    if (!team?.id) {
      setMatches([]);
      return;
    }

    try {
      setMatchesLoading(true);
      const matchData = await getMatchesByTeamId(team.id);
      setMatches(matchData);
    } catch (error) {
      console.error("Failed to load matches:", error);
      setMatches([]);
    } finally {
      setMatchesLoading(false);
    }
  }

  useEffect(() => {
    loadMatches();
  }, [team?.id]);

  function handleFilterChange(name, value) {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleClearFilters() {
    setFilters({
      map: "",
      opponent: "",
      startDate: "",
      endDate: "",
    });
  }

  const filteredMatches = matches.filter((match) => {
    const matchMap = match.map?.toLowerCase() || "";
    const matchOpponent = match.opponent?.toLowerCase() || "";
    const filterMap = filters.map.toLowerCase().trim();
    const filterOpponent = filters.opponent.toLowerCase().trim();

    const matchesMap = !filterMap || matchMap.includes(filterMap);
    const matchesOpponent =
      !filterOpponent || matchOpponent.includes(filterOpponent);
    const matchesStartDate =
      !filters.startDate || match.date >= filters.startDate;
    const matchesEndDate = !filters.endDate || match.date <= filters.endDate;

    return (
      matchesMap &&
      matchesOpponent &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  const stats = calculateBasicStats(filteredMatches);
  const lastTenResults = getLastTenResults(filteredMatches);
  const mapWinRates = calculateMapWinRates(filteredMatches);

  if (!team) {
    return null;
  }

  return (
    <div
      style={{
        padding: "2rem 1.5rem 3rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", margin: 0 }}>Dashboard</h1>
        <p style={{ margin: "0.6rem 0 0 0", color: "#cfcfcf" }}>
          Overview of your scrim performance for <strong>{team?.name}</strong>.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: "1rem",
          marginBottom: "2rem",
        }}
      >
        <div style={cardStyle}>
          <div style={cardLabelStyle}>Total Matches</div>
          <div style={cardValueStyle}>{stats.totalMatches}</div>
        </div>

        <div style={cardStyle}>
          <div style={cardLabelStyle}>Wins</div>
          <div style={cardValueStyle}>{stats.wins}</div>
        </div>

        <div style={cardStyle}>
          <div style={cardLabelStyle}>Losses</div>
          <div style={cardValueStyle}>{stats.losses}</div>
        </div>

        <div style={cardStyle}>
          <div style={cardLabelStyle}>Win Rate</div>
          <div style={cardValueStyle}>{stats.winRate}%</div>
        </div>
      </div>

      <div style={{ marginBottom: "1.5rem" }}>
        <MatchFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "1.5rem",
          alignItems: "start",
        }}
      >
        <div style={{ display: "grid", gap: "1.5rem" }}>
          <section style={sectionStyle}>
            <h2 style={sectionTitleStyle}>Map Win Rate</h2>

            {mapWinRates.length === 0 ? (
              <p style={{ margin: 0, color: "#cfcfcf" }}>No map stats yet.</p>
            ) : (
              <div style={{ display: "grid", gap: "0.75rem" }}>
                {mapWinRates.map((mapItem) => (
                  <div key={mapItem.map} style={compactRowStyle}>
                    <span><strong>Map:</strong> {mapItem.map}</span>
                    <span><strong>Played:</strong> {mapItem.total}</span>
                    <span><strong>Wins:</strong> {mapItem.wins}</span>
                    <span><strong>Losses:</strong> {mapItem.losses}</span>
                    <span><strong>Win Rate:</strong> {mapItem.winRate}%</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section style={sectionStyle}>
            <h2 style={sectionTitleStyle}>Last 10 Results</h2>

            {lastTenResults.length === 0 ? (
              <p style={{ margin: 0, color: "#cfcfcf" }}>No recent results yet.</p>
            ) : (
              <div style={{ display: "grid", gap: "0.75rem" }}>
                {lastTenResults.map((match) => (
                  <div key={match.id} style={compactRowStyle}>
                    <span><strong>Result:</strong> {match.result}</span>
                    <span><strong>Map:</strong> {match.map}</span>
                    <span><strong>Score:</strong> {match.score}</span>
                    <span><strong>Opponent:</strong> {match.opponent}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section style={sectionStyle}>
            {matchesLoading ? (
              <p style={{ margin: 0 }}>Loading matches...</p>
            ) : (
              <MatchList matches={filteredMatches} />
            )}
          </section>
        </div>

        <div style={{ display: "grid", gap: "1.5rem" }}>
          <section style={sectionStyle}>
            <MatchForm teamId={team.id} onMatchSaved={loadMatches} />
          </section>

          <section style={sectionStyle}>
            <PlayerManager teamId={team.id} />
          </section>
        </div>
      </div>
    </div>
  );
}

const sectionStyle = {
  border: "1px solid #333",
  borderRadius: "12px",
  padding: "1.2rem",
  background: "#202020",
};

const sectionTitleStyle = {
  margin: "0 0 1rem 0",
  fontSize: "1.35rem",
};

const cardStyle = {
  border: "1px solid #333",
  borderRadius: "12px",
  padding: "1rem",
  background: "#202020",
};

const cardLabelStyle = {
  fontSize: "0.95rem",
  color: "#cfcfcf",
  marginBottom: "0.5rem",
};

const cardValueStyle = {
  fontSize: "1.6rem",
  fontWeight: "700",
};

const compactRowStyle = {
  border: "1px solid #333",
  borderRadius: "10px",
  padding: "0.85rem 1rem",
  background: "#1b1b1b",
  display: "flex",
  gap: "1rem",
  flexWrap: "wrap",
};

export default DashboardPage;