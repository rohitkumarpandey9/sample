import React, { useReducer } from "react";

function Reducer(state, action) {
  switch (action.type) {
    case "inc":
      return { count: state.count + 1 };
    case "dec":
      return { count: state.count - 1 };
    case "res":
      return { count: 0 };
    default:
      return state;
  }
}

function Rohit() {
  const [state, dispatch] = useReducer(Reducer, { count: 0 });

  return (
    <>
      <h1>Count: {state.count}</h1>
      <button onClick={() => dispatch({ type: "inc" })}>Increase</button>
      <button onClick={() => dispatch({ type: "dec" })}>Decrease</button>
      <button onClick={() => dispatch({ type: "res" })}>reset</button>
    </>
  );
}

export default Rohit;
