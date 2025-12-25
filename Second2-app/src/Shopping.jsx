// import { useEffect, useState } from "react";
// import "./rohit.css";

// function FetchData() {
//   const [data, setData] = useState([]); // ✅ State variable

//   useEffect(() => {
//     async function GetData() {
//       let res = await fetch("https://dummyjson.com/products");
//       let data = await res.json();
//       setData(data.products);
//     }
//     GetData();
//   }, []);
//   return (
//     <>
//       <h1>Fetching data from API here</h1>
//       <div className="shopping">
//         {data.map((item) => {
//           return (
//             <>
//               <div className="item">
//                 <img src={item.thumbnail} alt="" />
//                 <p>ratting:{item.rating}</p>
//                 <p>
//                   price: <strike>{item.price}</strike>
//                 </p>
//                 <p>{item.description}</p>
//               </div>
//             </>
//           );
//         })}
//       </div>
//     </>
//   );
// }

// export default FetchData;
