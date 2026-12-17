











// import React, { useState,useEffect } from 'react';
// import axios from "axios";
// const Abc = () => {
//     const [value,setvalue]=useState([]);
//     const [tracks,settrack]=useState("");
//     useEffect(() => {
//       axios.get("http://localhost:5001/")
//            .then((res) => {
//             setvalue(res.data)
//     })}, []);
//     const posting=()=>{
//       axios.post("http://localhost:5001/contact",{
//         "name":"kamal",
//         "class":"AI&DS"
//       })
//     }
//     // console.log(value)
//     const datas=value.filter((item) => item.orderID.toString().includes(tracks) ||  item.orderLoc.toString().includes(tracks))
//   return (
//     <div>   
//       <p>id:</p><input type="text" onChange={(event)=>{settrack(event.target.value)}}/>
//       {datas
//         .map((i)=>{
//           return(
//             <p key={i.orderID}>
//                 {i.orderID}
//                 {i.orderLoc}
//                 {i.orderStatus}
//                 {i.orderPay}
//                 {i.price}
//                 {i.name}
//                 {i.contact}
//                 {i.orderDate}
//                 {i.orderTime}
//                 {i.shippedDate}
//                 {i.shippedTime}
//                 {i.deliveredDate}
//                 {i.deliveredTime}
//                 {i.shipmentLoc}
//                 {i.transitLoc}
//                 {i.transitDate}
//                 {i.transitTime}
//                 {i.productName}
//                 {i.productImg}
//            </p>
//            )})}
//            <button onClick={posting}>Click</button>
//       </div>
//   )
// }

// export default Abc



