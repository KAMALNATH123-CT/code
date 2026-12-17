import React from "react";
import { Routes, Route, Link } from 'react-router-dom';
import ProAdd from "./ProAdd";
import ShowPro from "./showPro";
import OrderTracking from "./OrderTracking";

function Home() {
    return (
        <div>
            <h1>Product Management</h1>
            <Link to="/add">Add Product</Link><br />
            <Link to="/show">Show Product</Link><br />
            <Link to="/orders">Order Tracking</Link>
        </div>
    );
}

function App() {
    return (
      <div>
            <nav>
                <Link to="/">Home</Link> |
                <Link to="/add">Add Product</Link> |
                <Link to="/show">Show Product</Link> |
                <Link to="/orders">Orders</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/add" element={<ProAdd />} />
                <Route path="/show" element={<ShowPro />} />
                <Route path="/orders" element={<OrderTracking />} />
            </Routes>
        </div>
    );
}

export default App;












// import React, { useState } from "react";
// function App() {
//   const [orderId, setOrderId] = useState("01653");
//     const [value,setvalue]=useState([]);
//     const [search,setsearch]=useState("");
//     useEffect(() => {
//       axios.get("http://localhost:5001")
//            .then((res) => {
//             setvalue(res.data)
//     })}, []);
//   return (
//     <div className="container">
//       <h3>Order Tracking</h3>
//       <label>Enter Order ID</label>
//       <input
//         type="text"
//         value={orderId}
//         onChange={(e) => setOrderId(e.target.value)}
//         placeholder="Enter Order ID"
//       />
//       {orderId === order.id ? (
//         <div className="order-card">
//           <h4>Order ID: {order.id}</h4>
//           <p><b>Location:</b> {order.location}</p>
//           <p><b>Status:</b> {order.status}</p>
//           <p><b>Payment:</b> {order.payment}</p>
//           <p><b>Contact:</b> {order.contact}</p>
//           <hr />
//           <div className="progress">
//             {steps.map((step, index) => (
//               <div className="step" key={index}>
//                 <div
//                   className={`circle ${
//                     index <= currentStep ? "active" : ""
//                   }`}
//                 >
//                   {index === 0 ? "✓" : index + 1}
//                 </div>
//                 <span>{step}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       ) : (
//         <p className="error">Order not found!</p>
//       )}
//       <button>CONTAINED</button>
//     </div>
//   );
// }
// export default App

// import Chip from '@mui/material/Chip';
// import Stack from '@mui/material/Stack';
// import React, { useState,useEffect } from 'react';
// import "./App.css";
// import axios from "axios";
// import Abc from "./Abc"
// function App() {
//   const [value,setvalue]=useState([]);
//   const [search,setsearch]=useState("");
    // useEffect(() => {
    //   axios.get("http://localhost:5001")
    //        .then((res) => {
    //         setvalue(res.data)
    // })}, []);
    // const movies=()=>{
    //   axios.post("http://localhost:5001/data",
    //   [{
    //     name:"sss",
    //     date:2002
    //   }]
    // )// .then(res=>console.log(res.data))
    // }
  // console.log(value)
  // return(
  //   <div>
  //       <Abc/>
  //   </div>
  //   )
  // }
  // export default App;