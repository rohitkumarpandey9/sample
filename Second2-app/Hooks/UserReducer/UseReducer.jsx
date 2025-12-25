import React from "react";
import { useReducer } from "react";
const UseReducer = () => {
  let initialState = 0;
  let reducer = (state, action) => {
    switch (action) {
      case "inrcrease":
        return state + 1;
      case "descrease":
        return state - 1;
    }
  };

  let [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <h1>Count {state}</h1>
      <button onClick={() => dispatch("inrcrease")}>Increase</button>
      <button onClick={() => dispatch("descrease")}>Increase</button>
    </div>
  );
};

export default UseReducer;
