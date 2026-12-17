import React from 'react'
const comp = () => {
  const [name, setName] = useState("")
  const handleChange = (e) => {
   localStorage.setItem("name", e.target.value)
    console. log(localStorage.getItem("name"))
}

return (
<>
<form>
<input name="name" onChange={handleChange} value={localStorage.getItem("name")} />
</form>
</>
)}

export default comp