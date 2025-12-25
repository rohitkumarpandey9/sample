import React, { useState } from "react";

function TodoList() {
  let [list, setList] = useState("");
  let [lists, setLists] = useState([]);
  let [msg, setMsg] = useState("");

  function insertData(e) {
    e.preventDefault();
    if (list.length === 0) {
      setMsg("type something");
      return;
    }

    setLists([...lists, list]);
    setList("");
  }

  function DelteItem(index) {
    let result = lists.filter((value, i) => i !== index);
    setLists(result);
  }
  return (
    <>
      <h1>TodoList</h1>
      <label htmlFor="">Enter the Details Bellow</label>
      <br />
      <br />
      <input
        type="text"
        name=""
        value={list}
        placeholder="type here "
        onChange={(e) => setList(e.target.value)}
        id=""
      />
      <br />
      <br />
      <button onClick={insertData}>Submit</button>
      <br />
      <br />

      <h4>Your Enter Task is Bellow</h4>
      {msg && <h3>{msg}</h3>}

      {lists.length === 0 ? (
        <h4>Nothing is enter Befored </h4>
      ) : (
        lists.map((value, index) => (
          <div className="data" key={index}>
            <h5>
              {value} <button onClick={() => DelteItem(index)}>Delete</button>
            </h5>
          </div>
        ))
      )}
    </>
  );
}

export default TodoList;
