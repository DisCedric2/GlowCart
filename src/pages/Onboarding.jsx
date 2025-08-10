import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/DITF.png"; // relative path from Onboarding.jsx

export default function Onboarding() {
  return (
    <div className="center-screen">
      <img src={logo} alt="logo" style={{ width: 450 }} />
      <h1>Your Beauty, Delivered</h1>
      <p>Minimal GlowCart — submit-ready web version</p>
      <Link to="/login">
        <button className="primary">Get Started</button>
      </Link>
    </div>
  );
}
