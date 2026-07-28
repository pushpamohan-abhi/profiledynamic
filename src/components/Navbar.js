import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <h2 className="logo">Dr. Pushpa Mohan</h2>

      {/* Mobile Menu Button */}
      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li><Link to="/">Home</Link></li>

        <li><Link to="/about">About</Link></li>

        <li className="dropdown">
          <span className="dropbtn">Academics ▼</span>

          <div className="dropdown-content">
            <Link to="/education">Education</Link>
            <Link to="/educationalqualification">Educational Qualification</Link>
            <Link to="/curricularownership">Curricular Ownership</Link>
            <Link to="/skills">Skills & Expertise</Link>
            <Link to="/roles">Roles & Responsibilities</Link>
            <Link to="/resourceperson">As Resource Person</Link>
            <Link to="/events">Events Organized</Link>
          </div>
        </li>

        <li className="dropdown">
          <span className="dropbtn">Professional Experience ▼</span>

          <div className="dropdown-content">
            <Link to="/experience?type=teaching">Teaching</Link>
            <Link to="/experience?type=industries">Industries</Link>
          </div>
        </li>

        <li className="dropdown">
          <span className="dropbtn">Research ▼</span>

          <div className="dropdown-content">
            <Link to="/research">Publications, Presented & Patents</Link>
            <Link to="/researchgrant">Research Grants</Link>
            <Link to="/membership">Professional Membership</Link>
          </div>
        </li>

        <li className="dropdown">
          <span className="dropbtn">Awards & Achievements ▼</span>

          <div className="dropdown-content">
            <Link to="/awards">Awards & Achievements</Link>
          </div>
        </li>

        <li><Link to="/consultancy">Consultancy</Link></li>

        <li><Link to="/contact">Contact</Link></li>

      </ul>

    </nav>
  );
}

export default Navbar;