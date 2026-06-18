import React from 'react'
import { useState } from 'react'

function New() {
    const [name,setName] = useState()

  return (
  <div>
    <input type="text" placeholder="Enter name:"
    value ={name}
    onChange = {(e) => setName(e.target.value)} />
 
  <p>Hello 😉 {name} </p>
  
  
  </div>
  )
}

export default New
