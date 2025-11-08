import HawkcareLogo from "./HawkcareLogo";
import "../styles/hawkcare-auth.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm({ title = "Login", email, setEmail, password, setPassword }) {
  // const [form, setForm] = useState({ email: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const flaskServer = "http://172.20.153.127:5000/";
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    console.log('yuh');
    e.preventDefault();
    try {
      const res = await fetch(`${flaskServer}login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.message || "Login failed");
      }

      const data = await res.json().catch(() => ({}));
      navigate('/dashboardstudent');
      // alert(`${title} success! (mock)\nToken: ${data?.token ?? "N/A"}`);
    } catch (e) {
      alert(e.message);
    }
  };

  // const submit = async (e) => {
  //   e.preventDefault();
  //   if (!form.email || !form.password) {
  //     alert("Please enter email and password.");
  //     return;
  //   }
  //   try {
  //     setLoading(true);
  //     await onSubmit?.(form);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleLogin} noValidate>
        <div className="brand-row">
  <HawkcareLogo size={40} />
  <h3 className="brand-name">HAWKCARE</h3>
</div>

        <h1 className="auth-title">{title}</h1>
        <p className="auth-subtitle">Use your campus credentials to sign in.</p>

        <div className="stack">
          <div className="form-group">
            <label htmlFor="email">Username</label>
            <input
              id="email"
              className="input"
              type="email"
              placeholder="Enter your Username"
              value={email}
              onChange={(e) =>{setEmail(e.target.value)}}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
  <label htmlFor="password">Password</label>
  <div className="field">
    <input
      id="password"
      className="input"
      type={showPw ? "text" : "password"}
      placeholder="Enter your password"
      value={password}
      onChange={(e) => {setPassword(e.target.value)}}
      autoComplete="current-password"
      required
    />
    <button
      type="button"
      className="end-btn"
      onClick={() => setShowPw((s) => !s)}
      aria-label={showPw ? "Hide password" : "Show password"}
    >
      {showPw ? "Hide" : "Show"}
    </button>
  </div>
</div>


          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>

        <p className="footnote">By continuing you agree to HAWKCARE terms.</p>
      </form>
    </div>
  );
}