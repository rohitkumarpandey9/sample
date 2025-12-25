import React from "react";
import { useState } from "react";

function Togle() {
  const [display, setDisplay] = useState(true);
  return (
    <>
      <button
        onClick={() => {
          setDisplay(!display);
        }}
      >
        Click here
      </button>
      {display ? <h1>hell0</h1> : null}
    </>
  );
}
export default Togle;
