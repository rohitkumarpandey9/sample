import { useEffect, useState } from "react";
import "./Flipkart.css";

function Flipkart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      let res = await fetch("http://localhost:2000/products");
      let result = await res.json();
      setData(result);
    }
    fetchData();
  }, []);

  return (
    <div className="flipkart-container">
      {data.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt={item.name} className="card-image" />
          <div className="card-content">
            <h3 className="card-name">{item.name}</h3>
            <p className="card-model">{item.model}</p>
            <p className="card-price">₹{item.price}</p>
            <p className="card-rating">⭐ {item.rating}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Flipkart;
