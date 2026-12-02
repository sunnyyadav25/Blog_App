
import React, { useContext, useState } from "react";
import axios from "axios";
import "../Style/Login.css";
import { useNavigate } from "react-router-dom";
import UserContext from "../UserContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(UserContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://blog-server2-e29x.onrender.com/user/login",
        {
          email: formData.email.trim(),
          password: formData.password,
        }
      );

      const data = response.data;

      const userData = data.user;

      if (!data.token || !userData || !userData.email) {
        setMessage(
          typeof data === "string"
            ? data
            : data.message || "Login failed. Please try again."
        );
        return;
      }

      // Save token and user in localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(userData));

      // Update user context
      login(userData);

      navigate("/");

    } catch (error) {
      console.log(error);

      setMessage(
        typeof error.response?.data === "string"
          ? error.response.data
          : error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <div className="login-logo">B</div>

          <span className="login-eyebrow">BLOGSPACE</span>

          <h1>Welcome Back</h1>

          <p className="login-subtitle">
            Login to continue your journey
          </p>
        </div>

        {message && (
          <div className="error-message">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>

        </form>

        <div className="login-footer">
          Welcome to BlogSpace.
        </div>

      </div>
    </div>
  );
};

export default Login;
