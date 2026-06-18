import React, { useState } from "react";

import underweight from "./assets/underweight.png";
import normalWeight from "./assets/img2.png";
import overWeight from "./assets/img3.png";
import obesity from "./assets/img4.png";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState("");
  const [msg, setMsg] = useState("");
  const [src, setSrc] = useState("");
  const [showResult, setShowResult] = useState(false);

  const calculateBMI = () => {
    if (!height || !weight) {
      alert("Please enter height and weight");
      return;
    }

    const h = Number(height) / 100;
    const bmiValue = (Number(weight) / (h * h)).toFixed(2);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setMsg("Under Weight");
      setSrc(underweight);
    } else if (bmiValue < 25) {
      setMsg("Normal Weight");
      setSrc(normalWeight);
    } else if (bmiValue < 30) {
      setMsg("Over Weight");
      setSrc(overWeight);
    } else {
      setMsg("Obesity");
      setSrc(obesity);
    }

    setShowResult(true);
  };

  const resetBMI = () => {
    setHeight("");
    setWeight("");
    setBmi("");
    setMsg("");
    setSrc("");
    setShowResult(false);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>BMI Calculator</h1>

      {!showResult ? (
        <>
          <input
            type="number"
            placeholder="Enter Height in cm"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <br />
          <br />

          <input
            type="number"
            placeholder="Enter Weight in kg"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <br />
          <br />

          <button onClick={calculateBMI}>Calculate BMI</button>
        </>
      ) : (
        <>
          <h2>BMI Calculator</h2>

          <h3>BMI: {bmi}</h3>

          <h3>Status: {msg}</h3>

          <img src={src} alt={msg} width="300" height="300" />

          <br />
          <br />

          <button onClick={resetBMI}>Calculate Again</button>
        </>
      )}
    </div>
  );
}

export default BMI;
