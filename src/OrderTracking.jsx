import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DataSharing = () => {
  const [storage, setStorage] = useState({
    id: sessionStorage.getItem("id") || "",
    name: sessionStorage.getItem("name") || "",
    price: sessionStorage.getItem("price") || "",
    ratting: sessionStorage.getItem("ratting") || ""
  });

  const [product, setProduct] = useState([]);

  const handle_name = (e) => {
    setStorage({ ...storage, [e.target.name]: e.target.value });
    sessionStorage.setItem(e.target.name, e.target.value);
  };

  const fetchProducts = () => {
    axios.get("http://localhost:5000/post")
      .then((res) => setProduct(res.data))
      .catch((err) => console.error("GET Error:", err));
  };

  const post_data = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/post", storage)
      .then((res) => {
        console.log("POST Success:", res.data);
        fetchProducts(); // Refresh list
      })
      .catch((err) => console.error("POST Error:", err));
  };

  const put_data = (e) => {
    e.preventDefault();
    // Fixed: Used backticks (`) instead of quotes (")
    axios.put(`http://localhost:5000/post/${storage.id}`, storage)
      .then((res) => {
        console.log("PUT Success:", res.data);
        fetchProducts(); // Refresh list
      })
      .catch((err) => console.error("PUT Error:", err));
  };

  const delete_data = (e) => {
    e.preventDefault();
    // Fixed: Used backticks (`) instead of quotes (")
    axios.delete(`http://localhost:5000/post/${storage.id}`)
      .then((res) => {
        console.log("DELETE Success:", res.data);
        fetchProducts(); // Refresh list
      })
      .catch((err) => console.error("DELETE Error:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <form>
        ID : <input name="id" onChange={handle_name} value={storage.id} /><br />
        Name : <input name="name" onChange={handle_name} value={storage.name} /><br />
        Price : <input name="price" onChange={handle_name} value={storage.price} /><br />
        Ratting : <input name="ratting" onChange={handle_name} value={storage.ratting} /><br />
        
        <button onClick={post_data}>Post</button>
        <button onClick={put_data}>Update</button>
        <button onClick={delete_data}>Delete</button>
      </form>
      <hr />
      <h3>Product List</h3>
      {product.map((item) => (
        <div key={item.id || item._id}>
          <p>{item.id} - {item.name} | ₹{item.price} | Rating: {item.ratting}</p>
        </div>
      ))}
    </div>
  );
};

export default DataSharing;

// git init
// git add .
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/KAMALNATH123-CT/portfolio.git
// git push -u origin main
// git remote add origin https://github.com/KAMALNATH123-CT/portfolio.git
// git branch -M main
// git push -u origin main 
// git remote set-url origin https://github.com/KAMALNATH123-CT/code.git
