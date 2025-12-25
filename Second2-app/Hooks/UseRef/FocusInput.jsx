import React, { useRef } from "react";

function FocusInput() {
  let inputRef = useRef();

  let handleChange = () => {
    inputRef.current.focus();
  };
  return (
    <>
      <input type="text" ref={inputRef} />
      <button onClick={handleChange}>FocusInput</button>
    </>
  );
}

export default FocusInput;
