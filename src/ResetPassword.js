import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API } from "./api";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=DM+Sans:wght@300;400;500&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .reset-root {
    min-height: 100vh;
    background: #0d0d0d;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .reset-root::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%);
    top: -100px;
    right: -100px;
    pointer-events: none;
  }

  .reset-root::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%);
    bottom: -80px;
    left: -80px;
    pointer-events: none;
  }

  .reset-card {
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

  .reset-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 48px;
    right: 48px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #d4af37, transparent);
  }

  .reset-label-top {
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #d4af37;
    margin-bottom: 10px;
  }

  .reset-title {
    font-family: 'Playfair Display', serif;
    font-size: 32px;
    font-weight: 600;
    color: #f5f5f0;
    margin-bottom: 12px;
    line-height: 1.2;
  }

  .reset-subtitle {
    font-size: 13px;
    font-weight: 300;
    color: #555;
    margin-bottom: 36px;
    line-height: 1.6;
  }

  .field-group {
    margin-bottom: 20px;
    position: relative;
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

  .field-input-wrap {
    position: relative;
  }

  .field-input {
    width: 100%;
    background: #1a1a1a;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 2px;
    padding: 13px 44px 13px 16px;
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

  .toggle-eye {
    position: absolute;
    right: 14px;
    top: 50%;
    transform: translateY(-50%);
    background: none;
    border: none;
    cursor: pointer;
    color: #444;
    font-size: 15px;
    padding: 0;
    line-height: 1;
    transition: color 0.2s;
  }

  .toggle-eye:hover {
    color: #888;
  }

  /* Password strength */
  .password-strength {
    margin-top: 8px;
    display: flex;
    gap: 4px;
  }

  .strength-bar {
    flex: 1;
    height: 2px;
    border-radius: 2px;
    background: #2a2a2a;
    transition: background 0.3s;
  }

  .strength-bar.active-weak   { background: #e05555; }
  .strength-bar.active-medium { background: #d4af37; }
  .strength-bar.active-strong { background: #5cb85c; }

  .strength-label {
    font-size: 10px;
    letter-spacing: 0.08em;
    margin-top: 5px;
    color: #555;
    text-align: right;
  }
  .strength-label.weak   { color: #e05555; }
  .strength-label.medium { color: #d4af37; }
  .strength-label.strong { color: #5cb85c; }

  /* Requirements checklist */
  .requirements {
    margin-top: 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .req-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11.5px;
    color: #444;
    transition: color 0.2s;
  }

  .req-item.met {
    color: #5cb85c;
  }

  .req-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: #333;
    flex-shrink: 0;
    transition: background 0.2s;
  }

  .req-item.met .req-dot {
    background: #5cb85c;
  }

  /* Match indicator */
  .match-indicator {
    margin-top: 8px;
    font-size: 11px;
    letter-spacing: 0.05em;
    transition: color 0.2s;
  }

  .match-indicator.match   { color: #5cb85c; }
  .match-indicator.nomatch { color: #e05555; }

  .reset-btn {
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

  .reset-btn:hover:not(:disabled) { background: #e0bc45; }
  .reset-btn:active:not(:disabled) { transform: scale(0.99); }
  .reset-btn:disabled { opacity: 0.6; cursor: not-allowed; }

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

  @keyframes spin { to { transform: rotate(360deg); } }

  .divider {
    height: 1px;
    background: rgba(255,255,255,0.06);
    margin: 28px 0;
  }

  .reset-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #555;
  }

  .reset-link {
    font-size: 12px;
    font-weight: 500;
    color: #d4af37;
    text-decoration: none;
    transition: color 0.2s;
  }

  .reset-link:hover { color: #e8c84d; }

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
    margin-bottom: 28px;
  }

  .go-login-btn {
    display: inline-block;
    padding: 13px 32px;
    background: #d4af37;
    border-radius: 2px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #0d0d0d;
    text-decoration: none;
    transition: background 0.2s;
  }

  .go-login-btn:hover { background: #e0bc45; }

  /* Invalid token state */
  .invalid-state {
    text-align: center;
    animation: fadeUp 0.4s ease forwards;
  }

  .invalid-icon {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    border: 1px solid rgba(220, 60, 60, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    font-size: 22px;
  }
`;

function getStrength(password) {
  if (!password) return { level: 0, label: "", cls: "" };
  if (password.length < 6) return { level: 1, label: "Weak", cls: "weak" };
  if (password.length < 10 || !/[0-9]/.test(password))
    return { level: 2, label: "Medium", cls: "medium" };
  return { level: 3, label: "Strong", cls: "strong" };
}

const requirements = [
  { label: "At least 8 characters", test: (p) => p.length >= 8 },
  { label: "Contains a number", test: (p) => /[0-9]/.test(p) },
  { label: "Contains a letter", test: (p) => /[a-zA-Z]/.test(p) },
];

export default function ResetPassword() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [invalidToken, setInvalidToken] = useState(!token);

  const strength = getStrength(password);
  const allReqsMet = requirements.every((r) => r.test(password));
  const passwordsMatch = password === confirm && confirm.length > 0;

  const submit = async () => {
    setError("");
    if (!allReqsMet) {
      setError("Please meet all password requirements.");
      return;
    }
    if (!passwordsMatch) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await API.post(`/reset-password/${token}`, { password });
      setSuccess(true);
    } catch (err) {
      const msg = err.response?.data || "";
      if (err.response?.status === 400 || msg.toLowerCase().includes("token")) {
        setInvalidToken(true);
      } else {
        setError(msg || "Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") submit();
  };

  // ── Invalid / expired token ──
  if (invalidToken) {
    return (
      <>
        <style>{styles}</style>
        <div className="reset-root">
          <div className="reset-card">
            <div className="invalid-state">
              <div className="invalid-icon">⚠️</div>
              <h3 className="success-title" style={{ color: "#e07070" }}>
                Link expired
              </h3>
              <p className="success-text">
                This password reset link is invalid or has expired.<br />
                Please request a new one.
              </p>
              <Link to="/forgot" className="go-login-btn"
                style={{ background: "#333", color: "#f0f0ec" }}>
                Request New Link
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── Success ──
  if (success) {
    return (
      <>
        <style>{styles}</style>
        <div className="reset-root">
          <div className="reset-card">
            <div className="success-state">
              <div className="success-icon">🔓</div>
              <h3 className="success-title">Password updated!</h3>
              <p className="success-text">
                Your password has been changed successfully.<br />
                You can now sign in with your new password.
              </p>
              <Link to="/" className="go-login-btn">Sign In →</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── Main form ──
  return (
    <>
      <style>{styles}</style>
      <div className="reset-root">
        <div className="reset-card">
          <p className="reset-label-top">Security</p>
          <h2 className="reset-title">Set a new<br />password</h2>
          <p className="reset-subtitle">
            Choose a strong password to secure your account.
          </p>

          {error && <div className="error-toast">{error}</div>}

          {/* New password */}
          <div className="field-group">
            <label className="field-label">New Password</label>
            <div className="field-input-wrap">
              <input
                className="field-input"
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={handleKey}
                autoComplete="new-password"
              />
              <button
                className="toggle-eye"
                onClick={() => setShowPass((v) => !v)}
                tabIndex={-1}
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>

            {password.length > 0 && (
              <>
                <div className="password-strength">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`strength-bar ${
                        strength.level >= i ? `active-${strength.cls}` : ""
                      }`}
                    />
                  ))}
                </div>
                <p className={`strength-label ${strength.cls}`}>
                  {strength.label}
                </p>
              </>
            )}

            <div className="requirements">
              {requirements.map((r) => (
                <div
                  key={r.label}
                  className={`req-item ${r.test(password) ? "met" : ""}`}
                >
                  <span className="req-dot" />
                  {r.label}
                </div>
              ))}
            </div>
          </div>

          {/* Confirm password */}
          <div className="field-group">
            <label className="field-label">Confirm Password</label>
            <div className="field-input-wrap">
              <input
                className="field-input"
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                onKeyDown={handleKey}
                autoComplete="new-password"
              />
              <button
                className="toggle-eye"
                onClick={() => setShowConfirm((v) => !v)}
                tabIndex={-1}
              >
                {showConfirm ? "🙈" : "👁️"}
              </button>
            </div>
            {confirm.length > 0 && (
              <p className={`match-indicator ${passwordsMatch ? "match" : "nomatch"}`}>
                {passwordsMatch ? "✓ Passwords match" : "✗ Passwords do not match"}
              </p>
            )}
          </div>

          <button
            className="reset-btn"
            onClick={submit}
            disabled={loading || !allReqsMet || !passwordsMatch}
          >
            {loading && <span className="btn-spinner" />}
            {loading ? "Updating..." : "Update Password"}
          </button>

          <div className="divider" />

          <div className="reset-footer">
            <span>Remember your password?</span>
            <Link to="/" className="reset-link">Sign in →</Link>
          </div>
        </div>
      </div>
    </>
  );
}
