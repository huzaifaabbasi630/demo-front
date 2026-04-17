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

  .signup-root {
    min-height: 100vh;
    background: #0d0d0d;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .signup-root::before {
    content: '';
    position: absolute;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, transparent 70%);
    top: -100px;
    left: -100px;
    pointer-events: none;
  }

  .signup-root::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%);
    bottom: -80px;
    right: -80px;
    pointer-events: none;
  }

  .signup-card {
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

  .signup-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 48px;
    right: 48px;
    height: 1px;
    background: linear-gradient(90deg, transparent, #d4af37, transparent);
  }

  .signup-label-top {
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #d4af37;
    margin-bottom: 10px;
  }

  .signup-title {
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

  .field-input.error-field {
    border-color: rgba(220, 60, 60, 0.4);
  }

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

  .signup-btn {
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

  .signup-btn:hover:not(:disabled) {
    background: #e0bc45;
  }

  .signup-btn:active:not(:disabled) {
    transform: scale(0.99);
  }

  .signup-btn:disabled {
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

  .signup-footer {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    color: #555;
  }

  .signup-link {
    font-size: 12px;
    font-weight: 500;
    color: #d4af37;
    text-decoration: none;
    transition: color 0.2s;
  }

  .signup-link:hover {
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

  .success-toast {
    background: rgba(92, 184, 92, 0.1);
    border: 1px solid rgba(92, 184, 92, 0.25);
    border-radius: 2px;
    padding: 10px 14px;
    font-size: 12.5px;
    color: #7dcf7d;
    margin-bottom: 20px;
    animation: fadeUp 0.3s ease;
  }
`;

function getStrength(password) {
  if (!password) return { level: 0, label: "", cls: "" };
  if (password.length < 6) return { level: 1, label: "Weak", cls: "weak" };
  if (password.length < 10 || !/[0-9]/.test(password))
    return { level: 2, label: "Medium", cls: "medium" };
  return { level: 3, label: "Strong", cls: "strong" };
}

export default function Signup() {
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const strength = getStrength(data.password);

  const submit = async () => {
    setError("");
    if (!data.email || !data.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      await API.post("/signup", data);
      setSuccess(true);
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
      <div className="signup-root">
        <div className="signup-card">
          <p className="signup-label-top">Get started</p>
          <h2 className="signup-title">Create your<br />account</h2>

          {error && <div className="error-toast">{error}</div>}
          {success && (
            <div className="success-toast">
              Account created! <Link to="/" className="signup-link">Sign in →</Link>
            </div>
          )}

          {!success && (
            <>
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
                  autoComplete="new-password"
                />
                {data.password.length > 0 && (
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
              </div>

              <button
                className="signup-btn"
                onClick={submit}
                disabled={loading}
              >
                {loading && <span className="btn-spinner" />}
                {loading ? "Creating account..." : "Create Account"}
              </button>

              <div className="divider" />

              <div className="signup-footer">
                <span>Already have an account?</span>
                <Link to="/" className="signup-link">Sign in →</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}