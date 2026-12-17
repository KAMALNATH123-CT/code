import React, { useState } from "react";
import axios from "axios";
import './hh.css';
import ShowPro from "./showPro";
function ProAdd() {
  const [add, setAdd] = useState(false);
  const [user, setUser] = useState({
    name: '',
    price: '',
    card: '0',
    image: ''
  });
  const [count, setCount] = useState(0);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const updateCount = (newCount) => {
    if (newCount < 0) return; // Prevents negative quantity
    setCount(newCount);
    setUser({ ...user, card: String(newCount) });
  }; 

  const regItem = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/add', user);
      alert("Product added successfully!");
      setUser({ name: '', price: '', card: '0', image: '' });
      setCount(0);
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div>
      <button onClick={() => setAdd(!add)}>ADD</button>
      {!add && (
        <div className="box">
          <h2>ADD PRODUCT</h2>
          <div>
            <label>Product Name</label><br />
            <input
              value={user.name}
              type="text"
              name="name"
              placeholder="Product Name"
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label>Price</label><br />
            <input
              value={user.price}
              type="number"
              name="price"
              placeholder="Price"
              onChange={handleChange}
              required
            />
          </div>
          <div style={{ height: '34px', width: '88px', border: '1px solid black', borderRadius: '20px', padding: '0', display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}>
            <button type="button" className="b" onClick={() => updateCount(count + 1)}>+</button>
            <span>{count}</span>
            <button type="button" className="b" onClick={() => updateCount(count - 1)}>-</button>
          </div>
          <div>
            <label>Image URL</label><br />
            <input
              value={user.image}
              name="image"
              placeholder="Image Link"
              onChange={handleChange}
              required
            />
          </div>
          <button className="button" onClick={regItem}>Add Product</button>
        </div>
      )}
      <ShowPro/>
    </div>
  );
}

export default ProAdd;
