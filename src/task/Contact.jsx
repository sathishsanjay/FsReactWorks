import React from "react";

import wipro from "../assets/wipro.png";
function Contact() {
  return (
    <div style={{ textAlign: "left" }}>
      <fieldset style={{ marginRight: "50%" }}>
        <h4>Contact : Sathish.wipro@wipro.com | +91-6374926321 </h4>
        <div>
          <img
            src={wipro}
            alt="Wipro Logo"
            style={{
              bottom: "20px",
              right: "20px",
              width: "60px",
            }}
          />
        </div>
        <h4>WIPRO TECHNOLOGY | Wipro Ltd.Global Operation</h4>
      </fieldset>
    </div>
  );
}

export default Contact;
