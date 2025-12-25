import React, { useState } from "react";
import "./Prop_Example1.css";
import Cards from "./Cards";
export const Prop_Example1 = () => {
  let [Num, setNum] = useState(0);
  return (
    <div>
      <nav>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
        <input type="text" placeholder="Search here " />

        <button
          style={{
            color: "black",
            height: "30px",
            background: "white",
            width: "80px",
            marginLeft: "130px",
          }}
        >
          Cart Item:{Num}
        </button>
      </nav>
      <Cards
        AddItem={() => {
          setNum(++Num);
        }}
        RemItem={() => {
          setNum(--Num);
        }}
      />
    </div>
  );
};
