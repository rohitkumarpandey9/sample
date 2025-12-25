import React, { useContext } from "react";
import { ContextApi } from "../../src/App.jsx";

// adjust the path if needed

const Forth = () => {
  const { count, setCount, num } = useContext(ContextApi);

  return (
    <div>
      <h2>Forth Component</h2>
      <p>Count from Context: {count}</p>
      <p>Num from Context: {num}</p>
      <button onClick={() => setCount(count + 1)}>Increase in Forth</button>
    </div>
  );
};

export default Forth;
