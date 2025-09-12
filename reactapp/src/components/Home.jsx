import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to Online Resume Builder</h1>
      <p>Create, customize, and download your professional resume in minutes.</p>
      <Link to="/build">
        <button>Start Building</button>
      </Link>
    </div>
  );
};

export default Home;
