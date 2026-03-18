import React from "react";
import { Link } from "react-router-dom";
import leafImage from "../assests/leaf.jpg";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${leafImage})` }}>
      <p className="tag">
        Tamil Nadu Agro Industries Development Corporation Limited
      </p>

      <div className="hero-content">
        <h1>
          Green Engineering <br />
          for a <span>Better Future</span>
        </h1>

        <p className="description">
          NAPKIN DESTROYER, NAPKIN VENDING MACHINE, PLASTIC SHREDDER,
          INCINERATORS, BOTTLE CRUSHER MACHINE, HYDRAULIC BALING MACHINE &
          ETC...
        </p>

        <div className="hero-buttons">
          <Link to="/products">
            <button className="explore">Explore Products</button>
          </Link>

          <Link to="/getquote">
            <button className="quote">Request a Quote</button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
