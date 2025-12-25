import React, { useMemo, useState } from "react";

const Usememmo = () => {
  let [count, setCount] = useState(0);
  let [name, setName] = useState("");
  let performanceExpensiveCal = useMemo(() => {});
  return (
    <>
      <div className="App">
        <h1>App</h1>
        <h1>The value of count is : {performanceExpensiveCal}</h1>
        <button
          onClick={() => {
            setCount(count + 1);
          }}
        >
          Print
        </button>
        <form action="">
          <label htmlFor="">Username</label>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            type="text"
            name=""
            id=""
          />
          <h1>text : {name}</h1>
        </form>
      </div>
    </>
  );
};

export default Usememmo;
