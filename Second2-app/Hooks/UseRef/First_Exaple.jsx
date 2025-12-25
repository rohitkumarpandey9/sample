import React from "react";
import { useRef } from "react";
const First_Exaple = () => {
  let name = useRef();
  let password = useRef();
  let image = useRef();
  let h1 = useRef();

  function login(e) {
    e.preventDefault();
    console.log(name.current.value);
    console.log(password.current.value);
    console.log(image.current);
    console.log(h1.current);
    h1.current.innerText = "Hello to wellcome ";
    h1.current.style.color = "blue";
    image.current.src = "link";
    if (name.current.value === "abcd" && password.current.value === "1234") {
      alert("login successfull ");
    } else {
      alert(" login failed ");
    }
  }
  return (
    <>
      <div className="App">
        <form action="">
          <h1 ref={h1}></h1>
          <label htmlFor="">Name</label>
          <input ref={name} type="text" />
          <label htmlFor="">password</label>
          <input ref={password} type="text" />
          <img ref={image} src="" alt="" />
          <button onClick={login}> login</button>
        </form>
      </div>
    </>
  );
};

export default First_Exaple;
