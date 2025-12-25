import React, { useCallback, useState } from "react";

function UseMemo() {
  let [num, setNum] = useState(1);
  let sqr = (n) => {
    for (let i = 0; i <= 100; i++) {}
    return n * n;
  };

  let result = useCallback(() => {
    return sqr(num);
  }, [num]);
  return (
    <>
      <h1>value is{result}</h1>
      <button
        onClick={() => {
          setNum(num + 1);
        }}
      >
        Increase
      </button>
    </>
  );
}

export default UseMemo;
