import { useState, useEffect } from "react";
import { API } from "./api";
import { Link } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .forgot-root {
    min-height: 100vh;
    background: #0d0d0d;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .forgot-root::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%);
    bottom: -100px;
    right: -100px;
    pointer-events: none;
  }

  .forgot-root::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%);
    top: -80px;
    left: -80px;
    pointer-events: none;
  }

  .forgot-card {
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

  .forgot-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 48px;
    right: 48px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #d4af37, transparent);
  }

  .forgot-label-top {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #d4af37;
    margin-bottom: 10px;
  }

  .forgot-title {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 600;
    color: #f5f5f0;
    margin-bottom: 12px;
    line-height: 1.2;
  }

  .forgot-subtitle {
    font-size: 13px;
    font-weight: 300;
    color: #555;
    margin-bottom: 36px;
    line-height: 1.6;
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

  .field-hint {
    margin-top: 7px;
    font-size: 11px;
    color: #3d3d3d;
    letter-spacing: 0.01em;
  }

  .send-btn {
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
  }

  .send-btn:hover:not(:disabled) {
    background: #e0bc45;
  }

  .send-btn:active:not(:disabled) {
    transform: scale(0.99);
  }

  .send-btn:disabled {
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

  /* Cooldown timer bar */
  .cooldown-bar-wrap {
    margin-top: 14px;
    background: #1a1a1a;
    border-radius: 2px;
    height: 2px;
    overflow: hidden;
  }

  .cooldown-bar-fill {
    height: 100%;
    background: #d4af37;
    transition: width 1s linear;
  }

  .cooldown-label {
    margin-top: 7px;
    font-size: 11px;
    color: #555;
    text-align: center;
    letter-spacing: 0.05em;
  }

  /* Success state */
  .success-state {
    text-align: center;
    animation: fadeUp 0.4s ease forwards;
  }

  .success-icon {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid rgba(212, 175, 55, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    font-size: 22px;
  }

  .success-title {
    font-family: 'Playfair Display', serif;
    font-size: 24px;
    color: #f5f5f0;
    margin-bottom: 10px;
  }

  .success-text {
    font-size: 13px;
    font-weight: 300;
    color: #555;
    line-height: 1.7;
    margin-bottom: 6px;
  }

  .success-email {
    font-size: 13px;
    font-weight: 500;
    color: #d4af37;
    margin-bottom: 28px;
    word-break: break-all;
  }

  .resend-btn {
    background: none;
    border: 1px solid rgba(212, 175, 55, 0.25);
    border-radius: 2px;
    padding: 10px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #d4af37;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    margin-bottom: 6px;
  }

  .resend-btn:hover:not(:disabled) {
    border-color: rgba(212, 175, 55, 0.5);
    background: rgba(212, 175, 55, 0.05);
  }

  .resend-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 28px 0;
  }

  .forgot-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #555;
  }

  .forgot-link {
    font-size: 12px;
    font-weight: 500;
    color: #d4af37;
    text-decoration: none;
    transition: color 0.2s;
  }

  .forgot-link:hover {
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

const COOLDOWN_SECONDS = 60;

export default function Forgot() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  // Pre-fill email from localStorage
  useEffect(() => {
    const savedEmail = localStorage.getItem("email");
    if (savedEmail) setEmail(savedEmail);
  }, []);

  // Cooldown countdown
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const send = async () => {
    setError("");
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    setLoading(true);
    try {
      await API.post("/forgot-password", { email });
      setSent(true);
      setCooldown(COOLDOWN_SECONDS);
    } catch (err) {
      setError(err.response?.data || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    if (cooldown > 0) return;
    setError("");
    setLoading(true);
    try {
      await API.post("/forgot-password", { email });
      setCooldown(COOLDOWN_SECONDS);
    } catch (err) {
      setError(err.response?.data || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") send();
  };

  const cooldownPct = ((COOLDOWN_SECONDS - cooldown) / COOLDOWN_SECONDS) * 100;

  return (
    <>
      <style>{styles}</style>
      <div className="forgot-root">
        <div className="forgot-card">

          {!sent ? (
            <>
              <p className="forgot-label-top">Account recovery</p>
              <h2 className="forgot-title">Forgot your<br />password?</h2>
              <p className="forgot-subtitle">
                Enter your email and we'll send you a link to reset your password.
              </p>

              {error && <div className="error-toast">{error}</div>}

              <div className="field-group">
                <label className="field-label">Email address</label>
                <input
                  className="field-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKey}
                  autoComplete="email"
                />
                <p className="field-hint">
                  We'll only use this to send your reset link.
                </p>
              </div>

              <button className="send-btn" onClick={send} disabled={loading}>
                {loading && <span className="btn-spinner" />}
                {loading ? "Sending..." : "Send Reset Link"}
              </button>

              <div className="divider" />

              <div className="forgot-footer">
                <span>Remember your password?</span>
                <Link to="/" className="forgot-link">Sign in →</Link>
              </div>
            </>
          ) : (
            <>
              <div className="success-state">
                <div className="success-icon">✉️</div>
                <h3 className="success-title">Check your inbox</h3>
                <p className="success-text">We sent a password reset link to</p>
                <p className="success-email">{email}</p>

                {error && <div className="error-toast">{error}</div>}

                <button
                  className="resend-btn"
                  onClick={resend}
                  disabled={cooldown > 0 || loading}
                >
                  {loading ? "Resending..." : cooldown > 0 ? `Resend in ${cooldown}s` : "Resend Email"}
                </button>

                {cooldown > 0 && (
                  <>
                    <div className="cooldown-bar-wrap">
                      <div
                        className="cooldown-bar-fill"
                        style={{ width: `${cooldownPct}%` }}
                      />
                    </div>
                    <p className="cooldown-label">
                      You can request a new link in {cooldown}s
                    </p>
                  </>
                )}
              </div>

              <div className="divider" />

              <div className="forgot-footer">
                <span>Wrong email?</span>
                <button
                  onClick={() => { setSent(false); setCooldown(0); setError(""); }}
                  style={{
                    background: "none", border: "none", cursor: "pointer",
                    fontFamily: "inherit"
                  }}
                  className="forgot-link"
                >
                  Change it →
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </>
  );
}