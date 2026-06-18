import React, { useState } from 'react';
import (usedispatch,useSelector) from 'react-redux';
import (decrement,increment,incrementByAmount,reset) from './counterSlice'

function Counter() {

    const count  = useSelector( (state) => state.counter.value)
    count dispatch = usedispatch()
    count[amount,setAmount] = useState(5)

  return (
    <div>

    <div>
      <button onClick={()=>dispatch(increment())}> + </button>
      <button onClick={()=>dispatch(decrement())}> - </button>
    </div>

    <input type='number' value={amount} onChange={ (e)=>setAmount(e.target.value)}/>

    <button onClick={()=>dispatch(incrementByAmount(amount))}> Add Amount </button>


</div>
  )
}

export default Counter
