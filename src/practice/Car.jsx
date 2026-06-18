import React from 'react'
import sk from '../assets/sk.jpg'

function Car() {
  const car = {
    name: "Thar",
    color: "black",
    model: "4x4",
    pic:sk

  };
  return (
    <div>
      <h1>Car Details</h1>
      <img src={"https://grouplandmark.in/media/1744189127882-thar-roxx-exterior-right-front-three-quarter-9.webp"} height="80%" width="90%"/>
      <h2>name:{car.name}</h2>
      <h2>color:{car.color}</h2>
      <h2>model:{car.model}</h2>
    </div>
  );
}

export default Car;
