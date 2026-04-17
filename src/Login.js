import { useState } from "react";
import { API } from "./api";
import { Link } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .login-root {
    min-height: 100vh;
    background: #0d0d0d;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .login-root::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%);
    top: -100px;
    right: -100px;
    pointer-events: none;
  }

  .login-root::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%);
    bottom: -80px;
    left: -80px;
    pointer-events: none;
  }

  .login-card {
    background: #111111;
    border: 1px solid rgba(255, 255, 255, 0.07);
    border-radius: 2px;
    padding: 52px 48px;
    width: 100%;
    max-width: 420px;
    position: relative;
    animation: fadeUp 0.6s ease forwards;
  }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .login-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 48px;
    right: 48px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #d4af37, transparent);
  }

  .login-label-top {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #d4af37;
    margin-bottom: 10px;
  }

  .login-title {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 600;
    color: #f5f5f0;
    margin-bottom: 36px;
    line-height: 1.2;
  }

  .field-group {
    margin-bottom: 20px;
  }

  .field-label {
    display: block;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 8px;
  }

  .field-input {
    width: 100%;
    background: #1a1a1a;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 2px;
    padding: 13px 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 300;
    color: #f0f0ec;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
  }

  .field-input::placeholder {
    color: #3a3a3a;
  }

  .field-input:focus {
    border-color: rgba(212, 175, 55, 0.5);
    background: #1d1d1d;
  }

  .login-btn {
    width: 100%;
    margin-top: 32px;
    padding: 14px;
    background: #d4af37;
    border: none;
    border-radius: 2px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #0d0d0d;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s, opacity 0.2s;
    position: relative;
    overflow: hidden;
  }

  .login-btn:hover:not(:disabled) {
    background: #e0bc45;
  }

  .login-btn:active:not(:disabled) {
    transform: scale(0.99);
  }

  .login-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .btn-spinner {
    display: inline-block;
    width: 14px;
    height: 14px;
    border: 2px solid rgba(0,0,0,0.3);
    border-top-color: #0d0d0d;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
    vertical-align: middle;
    margin-right: 6px;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 28px 0;
  }

  .login-links {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .login-link {
    font-size: 12px;
    font-weight: 400;
    color: #555;
    text-decoration: none;
    letter-spacing: 0.02em;
    transition: color 0.2s;
  }

  .login-link:hover {
    color: #d4af37;
  }

  .login-link.primary {
    color: #d4af37;
    font-weight: 500;
  }

  .login-link.primary:hover {
    color: #e8c84d;
  }

  .error-toast {
    background: rgba(220, 60, 60, 0.1);
    border: 1px solid rgba(220, 60, 60, 0.25);
    border-radius: 2px;
    padding: 10px 14px;
    font-size: 12.5px;
    color: #e07070;
    margin-bottom: 20px;
    animation: fadeUp 0.3s ease;
  }
`;

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await API.post("/login", data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("email", res.data.email);
      alert("Login successful");
    } catch (err) {
      setError(err.response?.data || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") submit();
  };

  return (
    <>
      <style>{styles}</style>
      <div className="login-root">
        <div className="login-card">
          <p className="login-label-top">Welcome back</p>
          <h2 className="login-title">Sign in to<br />your account</h2>

          {error && <div className="error-toast">{error}</div>}

          <div className="field-group">
            <label className="field-label">Email address</label>
            <input
              className="field-input"
              type="email"
              placeholder="you@example.com"
              value={data.email}
              onChange={(e) => setData({ ...data, email: e.target.value })}
              onKeyDown={handleKey}
              autoComplete="email"
            />
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <input
              className="field-input"
              type="password"
              placeholder="••••••••"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              onKeyDown={handleKey}
              autoComplete="current-password"
            />
          </div>

          <button className="login-btn" onClick={submit} disabled={loading}>
            {loading && <span className="btn-spinner" />}
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <div className="divider" />

          <div className="login-links">
            <Link to="/forgot" className="login-link">Forgot password?</Link>
            <Link to="/signup" className="login-link primary">Create account →</Link>
          </div>
        </div>
      </div>
    </>
  );
}