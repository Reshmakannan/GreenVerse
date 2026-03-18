import React, { useState } from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

function Navbar() {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const closeMenu = () => {
    setMenuActive(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        🌱 <span>GreenVerse Industries</span>
        <p>INDIA PVT LTD</p>
      </div>

      <div
        className={`hamburger ${menuActive ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`nav-links ${menuActive ? "active" : ""}`}>
        <li>
          <NavLink
            to="/"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/products"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Products
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/government"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Gov Projects
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/certifications"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Certifications
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/gallery"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Gallery
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/getquote"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Get Quote
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
