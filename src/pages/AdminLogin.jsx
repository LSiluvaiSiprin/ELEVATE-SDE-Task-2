import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo credentials only
    if (
      email.trim().toLowerCase() === "admin@credvault.com" &&
      password === "Admin@123"
    ) {
      localStorage.setItem("credvaultAdminLoggedIn", "true");
      setError("");
      navigate("/admin/applications");
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <main className="admin-login-page">
      <section className="admin-login-card">
        <div className="admin-login-logo">
          <span>CV</span>
        </div>

        <span className="admin-login-eyebrow">CREDVAULT ADMINISTRATION</span>

        <h1>
          Welcome <span>Back.</span>
        </h1>

        <p className="admin-login-description">
          Sign in to access your administration dashboard.
        </p>

        <form onSubmit={handleLogin}>
          <div className="admin-login-field">
            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="Enter your admin email"
              required
            />
          </div>

          <div className="admin-login-field">
            <label htmlFor="password">Password</label>

            <div className="admin-password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && <div className="admin-login-error">{error}</div>}

          <button type="submit" className="admin-login-button">
            Sign In to Dashboard →
          </button>
        </form>

        <div className="admin-login-demo">
          <strong>Demo Login Credentials</strong>
          <p>Email: admin@credvault.com</p>
          <p>Password: Admin@123</p>
        </div>

        <div className="admin-login-footer">
          Secure Admin Access · CredVault
        </div>
      </section>
    </main>
  );
}

export default AdminLogin;
