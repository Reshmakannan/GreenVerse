import React from "react";
import { useNavigate } from "react-router-dom";
import Hero from "./Hero";
import "./Home.css";

import sowmi from "../assests/napkin.png";
import vend from "../assests/vending.jpg";
import plas from "../assests/plastic.avif";
import inci from "../assests/incinerator.jpg";
import bottl from "../assests/bottle.jpg";
import hydra from "../assests/hydraulic.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <Hero />

      <div className="feature-bar" data-aos="fade-up">
        <div className="feature">✔ Mobile Responsive Design</div>
        <div className="feature">✔ Government Approved</div>
        <div className="feature">✔ ISO Quality Standards</div>
        <div className="feature">✔ After-Sales Support</div>
        <div className="feature">✔ Pan India Delivery</div>
      </div>

      <section className="about-us" data-aos="fade-right">
        <h2>About Us</h2>
        <p>
          At GreenVerse, we don't just build machines; we engineer a cleaner
          tomorrow. As pioneers in Green Engineering, we transform waste into
          worth with precision-built industrial solutions. From high-tech
          incinerators to heavy-duty plastic shredders, our innovation drives
          the circular economy. We are the trusted backbone for
          government-backed sustainability projects across the nation. Our
          mission is simple: bridging the gap between industrial power and
          eco-preservation.
        </p>

        <button className="learn-more-btn" onClick={() => navigate("/about")}>
          Learn More About Us
        </button>
      </section>

      <section className="our-products" data-aos="fade-up">
        <p>OUR PRODUCTS</p>
        <h2>Complete Eco-Machinery Catalog</h2>

        <div className="product-cards">
          {[
            {
              img: sowmi,
              title: "NAPKIN DESTROYER",
              desc: "Eco-friendly napkin disposal solution",
            },
            {
              img: vend,
              title: "NAPKIN VENDING MACHINE",
              desc: "Convenient napkin access for public places",
            },
            {
              img: plas,
              title: "PLASTIC SHREDDER",
              desc: "Efficient plastic waste shredding",
            },
            {
              img: inci,
              title: "INCINERATOR",
              desc: "Safe waste incineration solution",
            },
            {
              img: bottl,
              title: "BOTTLE CRUSHER",
              desc: "Crush bottles into reusable pieces",
            },
            {
              img: hydra,
              title: "HYDRAULIC BALING MACHINE",
              desc: "Compress waste for easy transport",
            },
          ].map((item, index) => (
            <div className="product-card" data-aos="zoom-in" key={index}>
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="view-details-btn">View Details</button>
            </div>
          ))}

          {/* <button
            className="view-products-btn"
            onClick={() => navigate("/products")}
          >
            View Products
          </button> */}
        </div>
        <button
          className="view-products-btn"
          onClick={() => navigate("/products")}
        >
          View Products
        </button>
      </section>

      <section className="our-clients" data-aos="fade-up">
        <p>OUR CLIENTS</p>
        <h2>
          TRUSTED BY BUSINESS <br />
          Companies that trust our technology and solutions
        </h2>

        <div className="clients-scroll">
          <div className="clients-track">
            <div className="client">● Caps Restaurant, Koduvayur</div>
            <div className="client">● Keerthy Auditorium, Pallassena</div>
            <div className="client">● Moolayil Auditorium, Pudussery</div>
            <div className="client">● Green Eco Systems</div>
            <div className="client">● ABC Industries</div>
            <div className="client">● City Hospital, Hyderabad</div>

            <div className="client">● Caps Restaurant, Koduvayur</div>
            <div className="client">● Keerthy Auditorium, Pallassena</div>
            <div className="client">● Moolayil Auditorium, Pudussery</div>
            <div className="client">● Green Eco Systems</div>
            <div className="client">● ABC Industries</div>
            <div className="client">● City Hospital, Hyderabad</div>
          </div>
        </div>
      </section>

      <section className="why-choose-us" data-aos="fade-up">
        <p className="section-tag">WHY CHOOSE US</p>
        <h2>Trusted. Certified. Reliable.</h2>

        <div className="why-cards">
          <div className="why-card" data-aos="flip-left">
            <div className="why-icon">🏛️</div>
            <h3>Govt. Empanelled</h3>
            <p>
              Officially empanelled with Kerala Agro Industries for state &
              central government procurement.
            </p>
          </div>

          <div className="why-card" data-aos="flip-left">
            <div className="why-icon">♻️</div>
            <h3>Eco-Certified</h3>
            <p>
              All machinery meets environmental compliance norms set by
              pollution control boards.
            </p>
          </div>

          <div className="why-card" data-aos="flip-left">
            <div className="why-icon">🎧</div>
            <h3>Full Support</h3>
            <p>
              1-month post-launch technical support, installation, and operator
              training included.
            </p>
          </div>

          <div className="why-card" data-aos="flip-left">
            <div className="why-icon">🔧</div>
            <h3>100+ Installations</h3>
            <p>
              Successfully installed across schools, hospitals, and government
              facilities across Kerala.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section" data-aos="fade-up">
        <h2>Ready to Go Green?</h2>

        <p>
          Contact us for product quotations, government procurement, or
          installation enquiries.
        </p>

        <div className="cta-buttons">
          <button className="cta-primary" onClick={() => navigate("/getquote")}>
            Get a Free Quote
          </button>

          <button
            className="cta-secondary"
            onClick={() => navigate("/products")}
          >
            Browse Products
          </button>
        </div>
      </section>
    </div>
  );
}

export default Home;
