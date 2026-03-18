import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h3>🌱 GreenVerse Industries</h3>

          <p>
            GreenVerse Industries India Pvt Ltd — TN Agro Industries empanelled
            manufacturer of eco-friendly machinery. Providing sustainable waste
            management solutions for institutions across India.
          </p>

          <div className="footer-social">
            <span>📘</span>
            <span>📸</span>
            <span>💼</span>
            <span>▶️</span>
          </div>
        </div>

        <div className="footer-links">
          <h4>PRODUCTS</h4>
          <ul>
            <li>Napkin Destroyers</li>
            <li>Vending Machines</li>
            <li>Plastic Shredders</li>
            <li>Incinerators</li>
            <li>Agglo Machines</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>COMPANY</h4>
          <ul>
            <li>About Us</li>
            <li>Gov. Projects</li>
            <li>Certifications</li>
            <li>Gallery</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>CONTACT</h4>
          <ul>
            <li>📍 Tamil Nadu, India</li>
            <li>📞 +91 XXXXX XXXXX</li>
            <li>✉️ info@greenverseindustries.in</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 GreenVerse Industries India Pvt Ltd</p>

        <div className="footer-badge">
          🏅 Tamil Nadu Agro Industries Empanelled
        </div>
      </div>
    </footer>
  );
}

export default Footer;
