import React from "react";
import "./Header.css";

export default function Header() {
  return (
    <header className="rb-header">
      <div className="rb-container">
        {/* Logo */}
        <div className="rb-logo">
          <span className="rb-logo-box">RB</span>
          <span className="rb-logo-text">redbus</span>
        </div>

        {/* Navigation Links */}
        <nav className="rb-nav">
          <a href="#">Bus Tickets</a>
          <a href="#">rYde</a>
          <a href="#">redRail</a>
          <a href="#">Hotels</a>
          <a href="#">Offers</a>
        </nav>

        {/* Right Actions */}
        <div className="rb-actions">
          <a href="#" className="rb-link">
            Help
          </a>
          <a href="#" className="rb-link">
            Manage Booking
          </a>

          <div className="rb-login">
            <button className="rb-login-btn">Login / SignUp ▾</button>
            <div className="rb-dropdown">
              <a href="#">SignUp</a>
              <a href="#">Login</a>
              <a href="#">Cancel Ticket</a>
              <a href="#">Print Ticket</a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
