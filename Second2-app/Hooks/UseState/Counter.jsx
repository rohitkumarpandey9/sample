import React from "react";
import { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);

  function inc() {
    setCounter(counter + 1);
  }

  return (
    <>
      <h1>values of the counter is = {counter}</h1>
      <button onClick={inc}>click here to increase the numbe </button>
    </>
  );
}

export default Counter;
