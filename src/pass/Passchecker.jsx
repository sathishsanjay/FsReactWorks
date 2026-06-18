import React, { useEffect, useState } from 'react'

function Passchecker() {

    const[pass,setPass]= useState("");
    const[msg,setMsg]= useState("");

    useEffect( ()=>
    {
    
        if(pass.length == 0){
            setMsg("please enter you password:");
        }
        else if(pass.length<3){
            setMsg("Weak password");
        }
        else if(pass.length<8) {
            setMsg("simple password");
        }
        else {
            setMsg("strong password");
        }
} , [pass]
    )
  return (
    
  <>
    <input type = 'password'
    onChange={(e) => setPass(e.target.value)}
    placeholder='enter password'
    />

<p>{msg}</p>

  </>

  )
}

export default Passchecker
