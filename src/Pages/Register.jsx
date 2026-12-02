
import React, { useState } from "react";
import axios from "axios";
import "../Style/Register.css";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
  });

  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[a-zA-Z ]{3,50}$/.test(formData.name.trim())) {
      newErrors.name =
        "Name must be 3-50 characters and contain only letters and spaces.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (formData.password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    } else if (!/[a-z]/.test(formData.password)) {
      newErrors.password = "Password must contain a lowercase letter.";
    } else if (!/[A-Z]/.test(formData.password)) {
      newErrors.password = "Password must contain an uppercase letter.";
    } else if (!/[0-9]/.test(formData.password)) {
      newErrors.password = "Password must contain a number.";
    } else if (!/[^a-zA-Z0-9]/.test(formData.password)) {
      newErrors.password = "Password must contain a special character.";
    }

    const age = Number(formData.age);

    if (
      formData.age.trim() === "" ||
      !Number.isInteger(age) ||
      age < 18 ||
      age > 100
    ) {
      newErrors.age = "Age must be between 18 and 100.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://blog-server2-e29x.onrender.com/user/register",
        {
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          age: Number(formData.age),
        }
      );

      setMessage("Registration successful! Redirecting to login...");
      setMessageType("success");

      setShowPassword(false);
      setErrors({});

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      const status = error.response?.status;
      const responseData = error.response?.data;

      if (!error.response) {
        setMessage(
          "Unable to connect to the server. Please check that your backend is running."
        );
      } else if (status === 409) {
        setMessage("This email is already registered.");
      } else if (Array.isArray(responseData)) {
        setMessage(responseData.join(". "));
      } else if (responseData?.errors?.length > 0) {
        setMessage(
          responseData.errors
            .map((err) => err.message)
            .join(". ")
        );
      } else {
        setMessage(
          typeof responseData === "string"
            ? responseData
            : responseData?.message || "Registration failed. Please try again."
        );
      }

      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-header">
          <div className="register-logo">R</div>

          <p className="register-eyebrow">
            GET STARTED TODAY
          </p>

          <h1>Create your account</h1>

          <p className="register-subtitle">
            Join us and get started with your journey.
          </p>
        </div>

        {message && (
          <div
            className={
              messageType === "success"
                ? "success-message"
                : "error-message"
            }
            role="status"
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          <div className="form-group">
            <label htmlFor="name">Full name</label>

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="name"
              aria-invalid={!!errors.name}
              required
            />

            {errors.name && (
              <small className="error-message">
                {errors.name}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              aria-invalid={!!errors.email}
              required
            />

            {errors.email && (
              <small className="error-message">
                {errors.email}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="password-wrapper">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                aria-invalid={!!errors.password}
                required
              />

              <button
                className="password-toggle"
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {errors.password && (
              <small className="error-message">
                {errors.password}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="age">Age</label>

            <input
              id="age"
              type="number"
              name="age"
              placeholder="Enter your age"
              value={formData.age}
              onChange={handleChange}
              min="18"
              max="100"
              step="1"
              aria-invalid={!!errors.age}
              required
            />

            {errors.age && (
              <small className="error-message">
                {errors.age}
              </small>
            )}
          </div>

          <button
            className="register-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}

            {!loading && (
              <span aria-hidden="true"> →</span>
            )}
          </button>

        </form>

        <p className="register-footer">
          Your information will be handled securely.
        </p>

      </div>
    </div>
  );
};

export default Register;
