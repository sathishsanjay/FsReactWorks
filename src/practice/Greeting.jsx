import React from 'react'

function Greeting(props) {
    const hour = new Date().getHours();
    const greeting = hour<12 ? "🌄Good morning ":hour<17?"🕑Good Afternoon" : "🌃Good Evening";
  return (
    <div>
      <h1>{greeting}</h1>
      <h2>{props.name},department of {props.dept}</h2>
    </div>
  )
}

export default Greeting
