import { useEffect, useState } from "react";
import "./App.css";
import { useAuth } from "./hooks/useAuth";
import LoginPage from "./pages/LoginPage";
import TeamSetupPage from "./pages/TeamSetupPage";
import DashboardPage from "./pages/DashboardPage";
import { logoutUser } from "./firebase/auth";
import { getTeamByOwnerUid } from "./firebase/firestore";

function App() {
  const { user, authLoading, isLoggedIn } = useAuth();
  const [team, setTeam] = useState(null);
  const [teamLoading, setTeamLoading] = useState(true);

  useEffect(() => {
    async function loadTeam() {
      if (!user) {
        setTeam(null);
        setTeamLoading(false);
        return;
      }

      try {
        setTeamLoading(true);
        const foundTeam = await getTeamByOwnerUid(user.uid);
        setTeam(foundTeam);
      } catch (error) {
        console.error("Failed to load team:", error);
        setTeam(null);
      } finally {
        setTeamLoading(false);
      }
    }

    if (!authLoading) {
      loadTeam();
    }
  }, [user, authLoading]);

  if (authLoading) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Valorant Scrim Tracker (Lite)</h1>
        <p>Checking auth state...</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  if (teamLoading) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>Valorant Scrim Tracker (Lite)</h1>
        <p>Loading team...</p>
      </div>
    );
  }

  return (
    <div>
      <header
        style={{
          borderBottom: "1px solid #333",
          background: "#181818",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "1.25rem 1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: "2rem" }}>
              Valorant Scrim Tracker (Lite)
            </h1>
            <p style={{ margin: "0.5rem 0 0 0", color: "#cfcfcf" }}>
              Team: {team?.name || "No team yet"}
            </p>
          </div>

          <div style={{ textAlign: "right" }}>
            <p style={{ margin: "0 0 0.35rem 0" }}>
              <strong>{user?.displayName || "No display name set"}</strong>
            </p>
            <p style={{ margin: "0 0 0.75rem 0", color: "#cfcfcf" }}>
              {user?.email}
            </p>
            <button onClick={logoutUser}>Logout</button>
          </div>
        </div>
      </header>

      {team ? <DashboardPage team={team} /> : <TeamSetupPage />}
    </div>
  );
}

export default App;