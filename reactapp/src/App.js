import React, { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import ResumeBuilder from "./ResumeBuilder";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="app">
      <Navbar isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
          <Route path="/builder" element={isAuthenticated ? <ResumeBuilder /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
