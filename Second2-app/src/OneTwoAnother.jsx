import React, { useEffect, useState } from "react";
import axios from "axios";

function OneTwoAnother() {
  let [item, setItem] = useState([]);
  let [searchItem, setSearchItem] = useState("");
  let [filtered, setFiltered] = useState([]);
  let [dData, setDData] = useState("");
  useEffect(() => {
    axios.get("https://fakestoreapi.com/products").then((res) => {
      setItem(res.data);
      setFiltered(res.data);
    });
  }, []);

  function searchKaro() {
    let value = searchItem;

    if (value.trim() === "") {
      setFiltered(item);
    } else {
      let newData = item.filter((p) =>
        p.title.toLowerCase().includes(value.toLowerCase())
      );
      setFiltered(newData);
    }
  }

  return (
    <>
      <h1>Ur Data</h1>
      <br />
      <h1>Selected price ={dData}</h1>

      <h1>Select from drop down :</h1>

      <select value={dData} onChange={(e) => setDData(e.target.value)}>
        <option value="Nothigg">All</option>

        {item.map((p) => (
          <option key={p.id}>{p.price}</option>
        ))}
      </select>
      <br />
      <br />
      <br />
      <input
        type="text"
        placeholder="Search here"
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
      />
      <br />
      <button onClick={searchKaro}>Search</button>

      {filtered.length === 0 ? (
        <h2>No Product Found</h2>
      ) : (
        filtered.map((i) => (
          <div className="data" key={i.id}>
            <p>
              <b>Name :</b> {i.title}
            </p>
            <img src={i.image} height={100} width={100} alt="" />
            <p>
              <b>Price :</b> ₹{i.price}
            </p>
          </div>
        ))
      )}
    </>
  );
}

export default OneTwoAnother;
