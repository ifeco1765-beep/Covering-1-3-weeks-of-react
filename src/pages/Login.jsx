import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  
  const redirectTo = location.state?.from?.pathname || "/";

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await login(username, password);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError("Incorrect username or password. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container" style={{ maxWidth: 420, paddingTop: 60, paddingBottom: 60 }}>
      <div className="form-section">
        <h1 style={{ fontSize: 22, marginBottom: 6 }}>Log in</h1>
        <p style={{ color: "var(--ink-soft)", fontSize: 13, marginBottom: 20 }}>
          {location.state?.from
            ? "Please log in to continue to checkout."
            : "Welcome back."}
        </p>

        {error && <div className="banner banner-error">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <Input
            id="username"
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
          <Input
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          <Button type="submit" block disabled={submitting}>
            {submitting ? "Logging in..." : "Log in"}
          </Button>
        </form>

        <p style={{ fontSize: 12, color: "var(--ink-soft)", marginTop: 18 }}>
          This is a practice login using DummyJSON's test accounts. Try{" "}
          <strong>username: emilys</strong> / <strong>password: emilyspass</strong>.
          See more test users at{" "}
          <a
            href="https://dummyjson.com/users"
            target="_blank"
            rel="noreferrer"
            style={{ color: "var(--market)" }}
          >
            dummyjson.com/users
          </a>
          .
        </p>

        <p style={{ fontSize: 13, marginTop: 14 }}>
          <Link to="/" style={{ color: "var(--market)", fontWeight: 600 }}>
            ← Back to shop
          </Link>
        </p>
      </div>
    </div>
  );
}