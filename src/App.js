import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Heman from "./Components/Heman";
import Escnm from "./Components/Escnm";
import "bootstrap/dist/css/bootstrap.min.css";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Heman />} />
        <Route path="/shop" element={<Escnm />} />
      </Routes>
    </Router>
  );
}

export default App;
