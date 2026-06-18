import React, { useState } from 'react'

function Toggle() {
     const[mode,setMode]= useState(true)
  return (
    <div style={{backgroundColor:mode?"black":"white" , color:mode?"white":"black",height:"100px"}
    }>
   <button onClick={()=>setMode(!mode)}>
    button
   </button>
       <p> I AM SATHISH</p>
      
    </div>
  )
}

export default Toggle
