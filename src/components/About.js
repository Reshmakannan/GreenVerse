import React from "react";
import "./About.css";
import aboutImg from "../assests/about-machine.webp";

function About() {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Us</h1>
          <p>
            Tamil Nadu Agro Industries Empanelled Eco-Machinery Manufacturer
          </p>
        </div>
      </div>

      <div className="about-top">
        <div className="about-container">
          <div className="about-image">
            <img src={aboutImg} alt="GreenVerse Machinery" />
          </div>

          <div className="about-text">
            <p>
              GreenVerse Industries India Pvt Ltd is a leading manufacturer of
              eco-friendly waste management machinery including sanitary napkin
              destroyers, plastic shredders, incinerators, vending machines and
              hydraulic baling systems.Our goal is to provide innovative
              industrial solutions that help institutions manage waste
              responsibly while reducing environmental impact. We collaborate
              with government organizations, hospitals, schools and industries
              to promote sustainable waste management.
            </p>

            <p>
              Through advanced engineering, strict quality standards and strong
              after-sales support, GreenVerse Industries is committed to
              building a cleaner and greener future.
            </p>
          </div>
        </div>
      </div>

      <div className="vm-section">
        <div className="vm-card mission">
          <div className="vm-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To provide accessible, efficient, and eco-conscious machinery that
            addresses modern sanitary and waste management challenges —
            delivering solutions that work for both people and the planet. We
            strive to make every school, clinic, and government facility a
            cleaner, greener space.
          </p>
        </div>

        <div className="vm-card vision">
          <div className="vm-icon">👁️</div>
          <h2>Our Vision</h2>
          <p>
            To be India's most trusted name in eco-technology and waste
            management equipment — driving measurable environmental change
            through engineering excellence, government empanelment, and a deep
            commitment to sustainable manufacturing practices.
          </p>
        </div>
      </div>

      <div className="impact-section">
        <h2>Our Impact</h2>
        <div className="impact-cards">
          <div className="impact-card">
            <h3>100+</h3>
            <p>Machines Installed</p>
          </div>
          <div className="impact-card">
            <h3>50+</h3>
            <p>Institutions Served</p>
          </div>
          <div className="impact-card">
            <h3>25+</h3>
            <p>Government Projects</p>
          </div>
          <div className="impact-card">
            <h3>10+</h3>
            <p>Years of Innovation</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
