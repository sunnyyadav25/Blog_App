
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Style/Navbar.css";
import UserContext from "../UserContext";

function Navbar() {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleExplore = () => {
    if (window.location.pathname === "/") {
      document.getElementById("blogs")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      navigate("/#blogs");
    }
  };

  return (
    <nav className="blog-navbar">
      <Link to="/" className="blog-logo">
        Blog<span>Space.</span>
      </Link>

      <div className="blog-nav-links">
        <Link to="/">Home</Link>

        <button
          type="button"
          onClick={handleExplore}
          className="explore-link"
        >
          Explore
        </button>

        {user && (
          <Link to="/dashboard">Dashboard</Link>
        )}
      </div>

      <div className="blog-nav-actions">
        {!user ? (
          <Link to="/login" className="login-link">
            Login
          </Link>
        ) : (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}

        {!user && (
          <Link to="/register" className="write-btn">
            Get Started
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
