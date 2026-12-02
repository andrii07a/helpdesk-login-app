import { useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

async function login(email, password) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Nepavyko prisijungti.");
  }

  return data;
}

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("helpdesk_user") || "null");
    } catch {
      return null;
    }
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(email, password);
      localStorage.setItem("helpdesk_token", result.token);
      localStorage.setItem("helpdesk_user", JSON.stringify(result.user));
      setUser(result.user);
      setPassword("");
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("helpdesk_token");
    localStorage.removeItem("helpdesk_user");
    setUser(null);
  };

  return (
    <main className="login-page">
      <section className="card login-card shadow border-0">
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="login-mark" aria-hidden="true">H</div>
            <h1 className="h3 fw-bold mt-3 mb-1">Helpdesk</h1>
            <p className="text-secondary mb-0">Prisijungimas</p>
          </div>

          {user ? (
            <div className="text-center">
              <p className="mb-4">Prisijungėte kaip <strong>{user.name}</strong>.</p>
              <button className="btn btn-outline-primary w-100" onClick={logout}>
                Atsijungti
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              {error && <div className="alert alert-danger py-2" role="alert">{error}</div>}
              <div className="mb-3">
                <label className="form-label" htmlFor="email">El. paštas</label>
                <input
                  id="email"
                  className="form-control form-control-lg"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="form-label" htmlFor="password">Slaptažodis</label>
                <input
                  id="password"
                  className="form-control form-control-lg"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </div>
              <button className="btn btn-primary btn-lg w-100" type="submit" disabled={loading}>
                {loading ? "Jungiamasi..." : "Prisijungti"}
              </button>
            </form>
          )}
        </div>
      </section>
      <p className="text-secondary small mt-4 mb-0">Helpdesk sistema</p>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
