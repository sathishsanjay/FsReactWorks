import React from 'react'

function find_area(radius){
          return 3.14 * radius * radius
}


function Circle() {


  return (
    <div>
       <h2> Area:{find_area(5)} </h2>
    </div>
  )
}

export default Circle
