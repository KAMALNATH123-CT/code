import React, { useState } from "react";
import axios from "axios";
import "./Register.css";
import { useEffect } from "react";

function Register() {
  const [user, setUser] = useState({
    name:'',email:'',phone:'',
    gender:'',password:''
  });
  const [users, setUsers] = useState({
    DOB:'',State:''
  });
  const [value, setvalue] = useState();
  const handleCombine = (e) => {
    e.preventDefault();
    setvalue({
      ...user,
      ...users
    });
  };
  const [showPassword, setShowPassword] = useState(false);
  const handleChange = (e) => {
    setUser({...user,[e.target.name]: e.target.value
    })};
  const handle = (e) => {
    setUsers({...users,[e.target.name]: e.target.value
    })};
    const regItem = ()=>{
      setvalue({...user,...users});
      console.log(value)
      axios.post('http://localhost:5000/reg',value)
    }
    // useEffect(
    //   axios.post('http://localhost:5000/reg',{value})
    // ) 
  return (
    <div className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>Create Account</h1>
          <p>Create your new account!.</p>
        </div>

          <div className="input-group">
            <label>Full Name</label>
            <input type="text" name="name" placeholder="Enter your full name"
              onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input type="email" name="email" placeholder="abc@gmail.com"
              onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" placeholder="Enter 10 digit number"
              onChange={handleChange} required />
          </div>

          <div className="input-group">
            <label>Gender</label>
            <select name="gender" onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="input-group">
            <label>Date Of Brith</label>
            <input type="date" name="DOB" placeholder="Date Of Brith"
              onChange={handle} required />
          </div>

          <div className="input-group">
            <label>State</label>
            <input type="text" name="State" placeholder="State"
              onChange={handle} required />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input type={showPassword ?"text":"password"} name="password" placeholder="Create password"
              onChange={handleChange} required />
          </div>

          <label className="show-password">
            <input type="checkbox" checked={showPassword} onChange={() =>setShowPassword(!showPassword)}/>Show Password
          </label>
          <button  variant={'outlined'} onClick={regItem}>Register Now</button>
        
        <p className="footer-text">Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}
export default Register;
