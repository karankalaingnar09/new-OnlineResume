import React from "react";
import { Link } from "react-router-dom";
 

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Resume Builder</h2>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/build">Build Resume</Link>
      </div>
    </nav>
  );
};

export default Navbar;
