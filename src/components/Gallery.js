import React, { useState } from "react";
import "./Gallery.css";

import install1 from "../assests/destroyer.jpg";
import install2 from "../assests/incineratorr.webp";
import product1 from "../assests/waste.jpg";
import product2 from "../assests/electric.avif";
import project1 from "../assests/hospital.jpg";
import project2 from "../assests/recycle.jpg";

const Gallery = () => {
  const [filter, setFilter] = useState("all");

  const galleryItems = [
    {
      id: 1,
      category: "installations",
      title: "Napkin Destroyer — School Installation",
      image: install1,
    },
    {
      id: 2,
      category: "products",
      title: "ATM Model Incinerator",
      image: product1,
    },
    {
      id: 3,
      category: "projects",
      title: "Waste Management Project",
      image: project1,
    },
    {
      id: 4,
      category: "products",
      title: "Electric Incinerator",
      image: product2,
    },
    {
      id: 5,
      category: "installations",
      title: "Hospital Installation",
      image: install2,
    },
    {
      id: 6,
      category: "projects",
      title: "Eco Recycling System",
      image: project2,
    },
  ];

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <h1>Gallery</h1>
        <p>Installation photos, product images & project documentation</p>
      </section>

      <section className="gallery-header">
        <p className="sub">PHOTO GALLERY</p>
        <h2>Our Products in Action</h2>

        <div className="gallery-buttons">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={filter === "products" ? "active" : ""}
            onClick={() => setFilter("products")}
          >
            Products
          </button>

          <button
            className={filter === "installations" ? "active" : ""}
            onClick={() => setFilter("installations")}
          >
            Installations
          </button>

          <button
            className={filter === "projects" ? "active" : ""}
            onClick={() => setFilter("projects")}
          >
            Projects
          </button>
        </div>
      </section>

      <section className="gallery-grid">
        {filteredItems.map((item) => (
          <div key={item.id} className="gallery-card">
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Gallery;
