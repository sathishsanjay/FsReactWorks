import React from 'react'
import lap from './lap'
import { useNavigate } from 'react-router-dom'

function Laptop() {
    const navigate = useNavigate();
  
  return (
    <div>
      <br/>
      <br/>
      <div className="container">
      {lap.map((m, index) => (
        <div className="card" key={index}>
          <img src={m.url} alt={m.name} />

          <p> {m.name}</p>
          <p> {m.spec}</p>
        </div>
      ))}

      <button className='button' onClick={() => navigate("/mobiles")} >Go to mobile page</button>
    </div>
    </div>
  )
}

export default Laptop
