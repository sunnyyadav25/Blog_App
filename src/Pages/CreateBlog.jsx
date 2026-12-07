
import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserContext from "../UserContext";
import "../Style/CreateBlog.css";

const CreateBlog = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const [blog, setBlog] = useState({
    title: "",
    description: "",
    content: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [imageError, setImageError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBlog({
      ...blog,
      [name]: value,
    });

    if (name === "image") {
      setImageError(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await axios.post(
        "https://blog-server2-e29x.onrender.com/blog/add",
        {
          ...blog,
          author: user?.name || user?.username || "Blogger",
        },
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      setMessage("Blog created successfully!");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);

    } catch (error) {
      console.log(error);

      if (error.response?.status === 401) {
        logout();
        navigate("/login");
      } else {
        setMessage(
          typeof error.response?.data === "string"
            ? error.response.data
            : error.response?.data?.message || "Unable to create blog."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-blog-page">
      <div className="create-blog-container">

        <div className="create-blog-heading">
          <p>BLOGSPACE</p>
          <h1>Create New Blog</h1>
          <span>
            Share your thoughts and ideas with the world.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="create-blog-form">

          <label>Blog Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter your blog title"
            value={blog.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Write a short description"
            value={blog.description}
            onChange={handleChange}
            required
          />

          <label>Blog Content</label>
          <textarea
            className="create-blog-content"
            name="content"
            placeholder="Write your blog here..."
            value={blog.content}
            onChange={handleChange}
            required
          />

          <label>Image URL (Optional)</label>
          <input
            type="url"
            name="image"
            placeholder="Paste your image URL"
            value={blog.image}
            onChange={handleChange}
          />

          {blog.image.trim() !== "" && (
            <div className="image-preview">
              <p>Image Preview</p>

              {!imageError ? (
                <img
                  src={blog.image}
                  alt="Blog Preview"
                  onError={() => setImageError(true)}
                />
              ) : (
                <p className="image-error">
                  Unable to load image. Please check your image URL.
                </p>
              )}
            </div>
          )}

          {message && (
            <p className="create-blog-message">
              {message}
            </p>
          )}

          <div className="create-blog-actions">
            <button type="submit" disabled={loading}>
              {loading ? "Publishing..." : "Publish Blog"}
            </button>

            <button
              type="button"
              className="cancel-create-btn"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateBlog;
