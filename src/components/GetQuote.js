import React, { useState } from "react";
import "./GetQuote.css";

const GetQuote = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    organization: "",
    product: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = () => {
    let newErrors = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/^[6-9]\d{9}$/.test(formData.phoneNumber))
      newErrors.phoneNumber = "Enter valid phone number";
    if (!/\S+@\S+\.\S+/.test(formData.emailAddress))
      newErrors.emailAddress = "Enter valid email";
    if (!formData.product) newErrors.product = "Please select a product";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await fetch("/api/get-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess("Quote request submitted successfully!");
        setFormData({
          fullName: "",
          phoneNumber: "",
          emailAddress: "",
          organization: "",
          product: "",
          message: "",
        });
        setErrors({});
      } else {
        alert("Failed to submit quote");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="quote-container">
      <h2>Request an Enquiry</h2>
      <form onSubmit={handleSubmit} className="quote-form">
        <div className="form-group">
          <input
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && <p className="error">{errors.fullName}</p>}
        </div>

        <div className="form-group">
          <input
            name="phoneNumber"
            placeholder="Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
          />
          {errors.phoneNumber && <p className="error">{errors.phoneNumber}</p>}
        </div>

        <div className="form-group">
          <input
            name="emailAddress"
            placeholder="Email"
            value={formData.emailAddress}
            onChange={handleChange}
          />
          {errors.emailAddress && (
            <p className="error">{errors.emailAddress}</p>
          )}
        </div>

        <div className="form-group">
          <input
            name="organization"
            placeholder="Organization"
            value={formData.organization}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <select
            name="product"
            value={formData.product}
            onChange={handleChange}
          >
            <option value="">Select Product</option>
            <option value="Napkin Destroyer">Napkin Destroyer</option>
            <option value="Plastic Shredder">Plastic Shredder</option>
            <option value="Eco-Friendly Incinerator">
              Eco-Friendly Incinerator
            </option>
            <option value="Napkin Vending Machine">
              Napkin Vending Machine
            </option>
            <option value="Agglomerator Machine">Agglomerator Machine</option>
            <option value="Hydraulic Baling Machine">
              Hydraulic Baling Machine
            </option>
          </select>
          {errors.product && <p className="error">{errors.product}</p>}
        </div>

        <div className="form-group">
          <textarea
            name="message"
            placeholder="Enter your requirements"
            value={formData.message}
            onChange={handleChange}
          />
          {errors.message && <p className="error">{errors.message}</p>}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Enquiry"}
        </button>

        {success && <p className="success">{success}</p>}
      </form>
    </div>
  );
};

export default GetQuote;
