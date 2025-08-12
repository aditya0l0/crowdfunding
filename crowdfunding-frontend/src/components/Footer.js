import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <span className="logo-icon">💰</span>
            <span className="logo-text">CrowdFundr</span>
          </div>
          <p className="footer-description">
            Empowering creators and connecting communities through reward-based crowdfunding.
          </p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/create">Create Project</Link></li>
            <li><Link to="/auth">Login</Link></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Support</h4>
          <ul className="footer-links">
            <li><a href="#help">Help Center</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#terms">Terms of Service</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Connect</h4>
          <div className="social-links">
            <a href="#twitter" className="social-link">🐦 Twitter</a>
            <a href="#facebook" className="social-link">📘 Facebook</a>
            <a href="#instagram" className="social-link">📷 Instagram</a>
            <a href="#linkedin" className="social-link">💼 LinkedIn</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 CrowdFundr. All rights reserved.</p>
        <p>Made with ❤️ for creators and backers worldwide</p>
      </div>
    </footer>
  );
}
