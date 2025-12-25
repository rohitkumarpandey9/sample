// import { useState } from "react";
// import { useEffect } from "react";
// import "./style.css";
// function App() {
//   let [items, setItems] = useState([]);
//   useEffect(() => {
//     async function fetchData() {
//       let res = await fetch("http://dummyjson.com/products");
//       let data = await res.json();
//       setItems(data.products);
//     }
//     fetchData();
//   }, []);
//   console.log(items);

//   return (
//     <>
//       <div className="shopping">
//         {items.map((item) => {
//           return (
//             <>
//               <div id="abc">
//                 <img src={item.thumbnail} alt="" />
//                 <p>price : {item.price}</p>
//                 <p>rating : {item.rating}</p>
//                 <button>add to cart</button>
//               </div>
//             </>
//           );
//         })}
//       </div>
//     </>
//   );
// }

// export default App;
