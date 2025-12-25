import React, { useState } from "react";

function UserName() {
  let [fdata, setFdata] = useState({
    name: "",
    pass: "",
  });

  function handleChange(e) {
    let { name, value } = e.target;
    setFdata((prev) => ({ ...prev, [name]: value }));
  }
  function insertData(e) {
    e.preventDefault();
    setFdata({
      name: "",
      pass: "",
    });
    alert("sucessfully");
  }
  return (
    <>
      <h1>Enter the details : </h1>

      <form action="" onSubmit={insertData}>
        <label htmlFor="">User Name</label>
        <br />
        <input
          name="name"
          value={fdata.name}
          onChange={handleChange}
          type="text"
          id=""
        />
        <br />
        <label htmlFor="">Password</label>
        <br />
        <input
          name="pass"
          value={fdata.pass}
          onChange={handleChange}
          type="text"
          id=""
        />
        <button>submit</button>
      </form>
    </>
  );
}

export default UserName;
