import React from "react";
import "./App.css";
import Home from "./practice/Home.jsx";
import Mob from "./practice/Mob.jsx";
import Laptop from "./practice/Laptop.jsx";

import {  Routes, Route  } from "react-router-dom";


function App() {
  return (
    <Routes>
                <Route path="/" element = {<Home/>}/>
                <Route path="/mobiles" element = {<Mob/>}/>
                <Route path="/laptop" element ={<Laptop/>}/>

    </Routes>
  );
}

export default App;
