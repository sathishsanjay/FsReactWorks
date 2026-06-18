import React from 'react'
import { NavLink } from 'react-router-dom'

function Home() {
  return (
    <div>
 <h1>SHOPIFY</h1>
 <div className='nav-buttons'>
        <NavLink to="/mobiles">
        <button className='button'>Mobiles</button>
        </NavLink>


        <NavLink to="/laptop">
        <button className='button'>Laptop</button>
        </NavLink>


</div>

    </div>
  )
}

export default Home
