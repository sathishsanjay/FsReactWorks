import React, { useEffect, useState } from 'react'

function Cricket() {

    const [Runs,setRuns]=useState(0);
    const [Overs,setOvers]=useState(0);
    const [Wicket,setWicket]=useState(0);
    const [MatchStatus,setMatchStatus]=useState(0);

    useEffect( () => (
          const[interval = setInterval(() => {

    if(Math.random()>0.8){
        setWickets((prevWickets)=> prevWickets +1);

    }
    
    setOvers((prevOvers)=> (prevOvers+0.5).toFixed
             
          })]


    
  return (
    <div>
      
    </div>
  )
}

export default Cricket
