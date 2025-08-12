import React, { useState } from "react";
import { login, signup } from '../api';

function Logo() {
  return (
    <div className="auth-logo">
      <span className="logo-icon">🚀</span>
      <span className="logo-text">CrowdFundr</span>
    </div>
  );
}

function LoginSignupPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let user;
      if (isLogin) {
        user = await login({ email, password });
      } else {
        user = await signup({ name, email, password });
      }
      if (user && user.id) {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("loggedIn", "true");
        window.location.href = "/";
      } else {
        alert("Login/Signup failed");
      }
    } catch (err) {
      alert(err.message || 'Login/Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <Logo />
        <h2 className="auth-title">{isLogin ? "Welcome Back" : "Join CrowdFundr"}</h2>
        <p className="auth-subtitle">
          {isLogin ? "Sign in to your account" : "Create your account to start funding projects"}
        </p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="auth-input"
            />
          )}
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="auth-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="auth-input"
          />
          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Please wait...' : (isLogin ? "Sign In" : "Create Account")}
          </button>
        </form>
        
        <div className="auth-switch">
          <button onClick={() => setIsLogin(!isLogin)} className="switch-button">
            {isLogin ? "Need an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginSignupPage;
