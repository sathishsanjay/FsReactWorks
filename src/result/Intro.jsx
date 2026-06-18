import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Intro() {
  const [reg_no, setreg_no] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const searchResults = () => {
    if (reg_no.trim() == "") {
      setError("register number required");
      return;
    }
    navigate(`/result/${reg_no}`);
  };
  return(
  <div>
    <h1>KARPAGAVINAYAGAR INSTITUTE OF TECHNOLOGY</h1>
    <h2>Student Result Portal</h2>

    <p> Are you ready to view your result </p>

    <input
      type="text"
      placeholder="Enter your register_number"
      value={reg_no}
      onChange={(e) => setreg_no(e.target.value)}
    />

    <button onClick={searchResults}> View result </button>

    <p className="error">{error}</p>
  </div>
  )
}

export default Intro
