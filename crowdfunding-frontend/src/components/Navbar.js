import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Logo() {
  return (
    <div className="logo">
      <span className="logo-icon">🚀</span>
      <span className="logo-text">CrowdFundr</span>
    </div>
  );
}

export default function Navbar({user, onLogout}){
  const nav = useNavigate();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <div className="brand" onClick={()=>nav('/')}>
          <Logo />
        </div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
        </div>
      </div>

      <div className="nav-right">
        <div className="search-container">
          <input 
            placeholder="Search projects..." 
            onKeyDown={(e)=>{ 
              if(e.key==='Enter'){ 
                nav(`/?q=${encodeURIComponent(e.target.value)}`) 
              } 
            }} 
            className="search-input"
          />
        </div>
        
        {user ? (
          <div className="profile-section">
            <div className="profile-dropdown">
              <button 
                className="profile-button" 
                onClick={toggleProfileDropdown}
              >
                <span className="user-avatar">👤</span>
                <span className="user-name">{user.name}</span>
                <span className="dropdown-arrow">▼</span>
              </button>
              
              {showProfileDropdown && (
                <div className="dropdown-menu">
                  <Link to={`/users/${user.id}/projects`} onClick={() => setShowProfileDropdown(false)}>
                    📋 My Projects
                  </Link>
                  <Link to={`/users/${user.id}/investments`} onClick={() => setShowProfileDropdown(false)}>
                    💼 My Investments
                  </Link>
                  <Link to={`/users/${user.id}/rewards`} onClick={() => setShowProfileDropdown(false)}>
                    🎁 My Rewards
                  </Link>
                  <Link to="/create" onClick={() => setShowProfileDropdown(false)}>
                    ➕ Create Project
                  </Link>
                  <div className="dropdown-divider"></div>
                  <button onClick={() => { onLogout(); setShowProfileDropdown(false); }} className="logout-button">
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="auth-links">
            <Link to="/auth" className="login-link">Login</Link>
          </div>
        )}
      </div>
    </div>
  );
}
