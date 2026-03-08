import { useState } from "react";
import {
  loginWithEmail,
  loginWithGoogle,
  signUpWithEmail,
} from "../firebase/auth";

function LoginPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      if (isSignup) {
        await signUpWithEmail(email, password, displayName);
      } else {
        await loginWithEmail(email, password);
      }
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setErrorMessage("");
    setLoading(true);

    try {
      await loginWithGoogle();
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "420px", margin: "0 auto" }}>
      <h1>{isSignup ? "Create Account" : "Login"}</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
        {isSignup && (
          <input
            type="text"
            placeholder="Display name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Create account" : "Login"}
        </button>
      </form>

      <button
        onClick={handleGoogleLogin}
        disabled={loading}
        style={{ marginTop: "1rem", width: "100%" }}
      >
        Continue with Google
      </button>

      <button
        onClick={() => setIsSignup(!isSignup)}
        style={{ marginTop: "1rem", width: "100%" }}
      >
        {isSignup
          ? "Already have an account? Login"
          : "Need an account? Sign up"}
      </button>

      {errorMessage && (
        <p style={{ marginTop: "1rem", color: "tomato" }}>{errorMessage}</p>
      )}
    </div>
  );
}

export default LoginPage;