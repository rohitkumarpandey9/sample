import React, { useEffect } from "react";
import ShoppIngHeader from "./ShoppIngHeader";
import { useState } from "react";
// import { response } from "express";

const Shopping = () => {
  let [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setData(data.products);
      })

      .catch((err) => {
        console.log("someting wrong here ", err);
      });
  }, []);

  return (
    <>
      <div className="header">
        <ShoppIngHeader />
      </div>

      <h2 style={{ textAlign: "center" }}>🛍️ Product List</h2>

      <div
        className="shopping"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          padding: "20px",
        }}
      >
        {data.map((item) => (
          <div
            key={item.id}
            className="product-card"
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>Category: {item.category}</p>
            <p>💰 Price: ${item.price}</p>
            <p>Stock: {item.stock}</p>
            <div
              className="images"
              style={{ display: "flex", gap: "5px", overflowX: "auto" }}
            >
              {item.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={item.title}
                  style={{
                    width: "100px",
                    height: "100px",
                    objectFit: "cover",
                    borderRadius: "5px",
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Shopping;
