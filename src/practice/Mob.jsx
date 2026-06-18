import React from "react";
import mobile from "./mobile";
import { useNavigate } from "react-router-dom";

function Mob() {
  const navigate = useNavigate();
  return (
    <div>
      <br />
      <br />
      <div className="container">
        {mobile.map((m, index) => (
          <div className="card" key={index}>
            <img src={m.url} alt={m.name} />

            <p> {m.name}</p>
            <p> {m.spec}</p>
          </div>
        ))}

        <button className="button" onClick={() => navigate("/laptop")}>
          Go to Laptop page
        </button>
      </div>
    </div>
  );
}

export default Mob;
