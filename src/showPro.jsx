import React, { useState, useEffect } from "react";
import axios from "axios";
import './hh.css';

function ShowPro() {
  const [show, setShow] = useState(false);
  const [value, setValue] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/add");
        setValue(res.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide Products" : "Show Products"}
      </button>

      {show && value.map((i) => (
        <div className="box" key={i._id}>
          <img src={i.image} alt={i.name} />
          <h1>{i.name}</h1>
          <p>Price: {i.price}</p>
          <div>Quantity: {i.card}</div>
          <button>Order</button>
        </div>
      ))}
    </div>
  );
}

export default ShowPro;