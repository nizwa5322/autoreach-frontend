
import { useState } from "react";
import "./Login.css";

// Reusable AI Brain logo made with SVG.
function AIBrainLogo() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="ai-brain-logo"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Brain outline */}
      <path
        d="M49 19 C39 8 22 17 24 31 C10 34 12 53 22 59 C15 72 27 85 40 80 C44 91 56 91 60 80 C74 86 86 73 78 60 C90 49 84 34 74 31 C77 17 59 9 49 19Z"
        stroke="#69A9E8"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Brain circuit lines */}
      <path
        d="M49 20 V79 M25 39 L43 48 L29 62 M74 39 L56 48 L70 62 M43 48 V66 M56 48 V66"
        stroke="#69A9E8"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Circuit nodes */}
      <circle cx="25" cy="39" r="4" fill="#FFFFFF" />
      <circle cx="74" cy="39" r="4" fill="#FFFFFF" />
      <circle cx="29" cy="62" r="4" fill="#FFFFFF" />
      <circle cx="70" cy="62" r="4" fill="#FFFFFF" />
      <circle cx="49" cy="20" r="4" fill="#FFFFFF" />
      <circle cx="49" cy="79" r="4" fill="#FFFFFF" />
    </svg>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const correctEmail = "admin@autoreach.com";
    const correctPassword = "AutoReach@123";

    if (
      email.trim().toLowerCase() === correctEmail &&
      password === correctPassword
    ) {
      onLogin();
    } else {
      alert("Incorrect Gmail or Password!");
    }
  };

  return (
    <div className="login-page">
      {/* Left branding panel */}
      <div className="login-brand-panel">
        <div className="login-brand">
          <AIBrainLogo />
          <div className="login-brand-name">
            Auto<span>Reach</span>
            <small>AI SALES WORKSPACE</small>
          </div>
        </div>

        <div className="login-welcome">
          <p className="login-eyebrow">INTELLIGENT SALES AUTOMATION</p>
          <h1>
            Smarter Sales.<br />
            Stronger Connections.
          </h1>
          <p>
            Discover potential customers, qualify leads, and manage
            your sales workflow from one workspace.
          </p>
        </div>

        <div className="login-footer">
          © 2026 AutoReach. All rights reserved.
        </div>
      </div>

      {/* Right login form */}
      <div className="login-form-panel">
        <div className="login-form-card">
          <div className="login-mobile-brand">
            <AIBrainLogo />
            <strong>
              Auto<span>Reach</span>
            </strong>
          </div>

          <p className="login-eyebrow">WELCOME BACK</p>
          <h2>Sign in to your account</h2>
          <p className="login-description">
            Enter your details to access your workspace.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />

            <div className="login-password-heading">
              <label htmlFor="login-password">Password</label>
              <button
                type="button"
                className="login-text-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <div className="login-options">
              <label className="remember-option">
                <input type="checkbox" />
                Remember me
              </label>
            </div>

            <button type="submit" className="login-submit-button">
              Sign In
            </button>
          </form>

          <p className="login-security-note">
            Secure access to your AutoReach workspace.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
