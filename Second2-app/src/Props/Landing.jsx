import React, { useState } from "react";
import { Dashbord } from "./Dashbord";

export const Landing = () => {
  let [count, setCount] = useState(0);
  function counter() {
    setCount(++count);
  }
  return (
    <>
      <div>Landing page count value is:{count}</div>
      <button onClick={counter}>Increase the Number </button>
      <Dashbord props={count} />
    </>
  );
};
