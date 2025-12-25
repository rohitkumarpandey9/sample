import React, { useState } from "react";

function Bg_changer() {
  // state banayi jisme background color store hoga
  const [bg, setBg] = useState("white");

  // background change karne ka function
  function change() {
    // random color generate karte hain
    const colors = [
      "red",
      "blue",
      "green",
      "yellow",
      "pink",
      "orange",
      "purple",
    ];
    const random = Math.floor(Math.random() * colors.length);
    setBg(colors[random]);
  }

  return (
    <div style={{ backgroundColor: bg, height: "100vh" }}>
      <button
        onClick={change}
        style={{
          height: "40px",
          width: "200px",
          backgroundColor: "brown",
          position: "relative",
          left: "50vh",
        }}
      >
        Click here for change Bg
      </button>
    </div>
  );
}

export default Bg_changer;
