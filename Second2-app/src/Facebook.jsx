import { useState, useEffect, useSyncExternalStore } from "react";
import "./Facebook.css";

function Facebook() {
  let [Uname, setUname] = useState("");
  let [pwd, setPwd] = useState("");
  let [Admins, setAdmin] = useState([]);

  useEffect(() => {
    async function fetchData() {
      let res = await fetch("http://localhost:1000/Admin");
      let data = await res.json();
      setAdmin(data);
    }
    fetchData();
  }, []);

  function Val_Facebook() {
    // e.preventDefault(); // stop page refresh

    let isPresent = Admins.filter(
      (user) => user.name === Uname && user.password === pwd
    );

    if (isPresent.length > 0) {
      alert("Login successful ✅");
    } else {
      alert("Login failed ❌");
    }
  }

  return (
    <div className="facebook">
      <div className="thumnail">
        <h1>Facebook</h1>
      </div>
      <form onSubmit={Val_Facebook}>
        <p>Log in to Facebook</p>

        <input
          value={Uname}
          onChange={(e) => setUname(e.target.value)}
          type="text"
          placeholder="Enter email"
        />

        <img
          height={30}
          id="hide"
          src="https://cdn-icons-png.flaticon.com/512/4121/4121492.png"
          alt=""
        />

        <input
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          type="password"
          placeholder="Password"
        />

        <button type="submit">Login</button>
        <a href="#">Forgot Password?</a>
      </form>
    </div>
  );
}

export default Facebook;
// npx json --server --watch
