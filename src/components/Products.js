import React from "react";
import "./Product.css";
import { useNavigate } from "react-router-dom";

import napkin from "../assests/napkin.png";
import shredder from "../assests/plastic.avif";
import incinerator from "../assests/incinerator.jpg";
import vending from "../assests/vending.jpg";
import aglo from "../assests/bottle.jpg";
import baler from "../assests/hydraulic.jpg";

function Products() {
  const navigate = useNavigate();

  const products = [
    {
      id: "napkin-destroyer",
      img: napkin,
      title: "Napkin Destroyer",
      desc: "Hygienic and safe disposal solution for sanitary napkins, ideal for schools, offices, hospitals and public facilities.",
    },
    {
      id: "plastic-shredder",
      img: shredder,
      title: "Plastic Shredder",
      desc: "Efficient machine designed to shred plastic waste for recycling and sustainable waste management.",
    },
    {
      id: "incinerator",
      img: incinerator,
      title: "Eco-Friendly Incinerator",
      desc: "High-temperature waste disposal unit designed for sanitary and medical waste management.",
    },
    {
      id: "vending-machine",
      img: vending,
      title: "Napkin Vending Machine",
      desc: "Automatic sanitary napkin dispensing machine ideal for schools, colleges and workplaces.",
    },
    {
      id: "agglomerator",
      img: aglo,
      title: "Agglomerator Machine",
      desc: "Converts thin plastic waste into reusable granules for recycling industries.",
    },
    {
      id: "baling-machine",
      img: baler,
      title: "Hydraulic Baling Machine",
      desc: "Compresses recyclable materials into compact bundles for easier storage and transport.",
    },
  ];

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <h2>Product Catalog</h2>
        <p>Eco-Friendly Machinery Range</p>

        <p className="products-desc">
          All products are designed for durability, ease of use, and maximum
          eco-efficiency. Suitable for schools, hospitals, institutions, and
          government facilities.
        </p>
      </div>

      <div className="products-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <div className="product-content">
              <img src={item.img} alt={item.title} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>

            <div className="product-buttons">
              <button
                className="details-btn"
                onClick={() => navigate(`/products/${item.id}`)}
              >
                View Details
              </button>
              <button
                className="enquire-btn"
                onClick={() => navigate("/getquote")}
              >
                Enquire
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
