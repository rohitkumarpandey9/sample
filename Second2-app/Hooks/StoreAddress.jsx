import React, { useState } from "react";
import "./StoreAddress.css";

const StoreAddress = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // form submit handler (optional, yahan preventDefault lagaya h)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter the name"
          value={formData.name}
          onChange={handleChange}
        />

        <br />

        <label>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Enter the Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br />

        <button type="submit">Submit</button>
      </form>

      {/* Footer part */}
      <footer
        style={{ marginTop: "20px", background: "#f5f5f5", padding: "10px" }}
      >
        <h3>Live Preview:</h3>
        <p>
          <strong>Name:</strong> {formData.name || "___"}
        </p>
        <p>
          <strong>Email:</strong> {formData.email || "___"}
        </p>
      </footer>
    </div>
  );
};

export default StoreAddress;
