import axios from 'axios'
import React from 'react'
import { useState } from 'react'

function MongoData() {
    const [value,setvalue]=useState({name:'',email:'',pass:''});
    const addItem = ()=>{
        axios.post('http://localhost:5001/add',value)
    }
    function handle(e){
      setvalue({...value,[e.target.name]:e.target.value})
  }
  return (
    <div>
        name:<input onChange={handle} name="name"/>
        email:<input onChange={handle} name="email"/>
        password<input onChange={handle} name="pass"/>
        <button variant={'outlined'} onClick={addItem}>post</button>
    </div>
  )
}

export default MongoData