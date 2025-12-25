// import React, { use } from "react";
import { useEffect } from "react";
import { useState } from "react";
// import Link from

export const Facebook = () => {
  let [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((response) => response.json())
      .then((data) => {
        // console.log(data);
        setData(data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return (
    <>
      <h1>Facebook Data Fetching</h1>
      <div className="data">
        {data.map((item) => (
          <div className="api_data">
            <p>{item.title}</p>
            <a href="">{item.url}</a>
            <div className="thumnail">{item.thumbnailUrl}</div>
          </div>
        ))}
      </div>
    </>
  );
};
