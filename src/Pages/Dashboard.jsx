
import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import UserContext from "../UserContext";
import "../Style/Dashboard.css";

const Dashboard = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBlog, setEditingBlog] = useState(null);
  const [message, setMessage] = useState("");

  const API = "https://blog-server2-e29x.onrender.com/blog";

  const getHeaders = () => ({
    Authorization: "Bearer " + localStorage.getItem("token"),
  });

  // Get user's blogs
  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${API}/my-blogs`, {
        headers: getHeaders(),
      });

      const blogData = response.data.blogs || response.data;

      setBlogs(Array.isArray(blogData) ? blogData : []);
    } catch (error) {
      console.log(error);

      if (error.response?.status === 401) {
        logout();
        navigate("/login");
        return;
      }

      setMessage("Unable to load blogs. Check your backend API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Delete blog
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/delete/${id}`, {
        headers: getHeaders(),
      });

      setBlogs((prevBlogs) =>
        prevBlogs.filter(
          (blog) => String(blog._id || blog.id) !== String(id)
        )
      );

      setMessage("Blog deleted successfully!");
    } catch (error) {
      console.log(error);
      setMessage("Unable to delete blog.");
    }
  };

  // Start editing
  const handleEdit = (blog) => {
    setEditingBlog({
      ...blog,
      title: blog.title || "",
      description: blog.description || "",
      content: blog.content || "",
      image: blog.image || "",
    });
  };

  // Update blog
  const handleUpdate = async (e) => {
    e.preventDefault();

    const id = editingBlog._id || editingBlog.id;

    try {
      const response = await axios.put(
        `${API}/update/${id}`,
        {
          title: editingBlog.title,
          description: editingBlog.description,
          content: editingBlog.content,
          image: editingBlog.image,
        },
        {
          headers: getHeaders(),
        }
      );

      const updatedBlog = response.data.blog || response.data;

      setBlogs((prevBlogs) =>
        prevBlogs.map((blog) =>
          String(blog._id || blog.id) === String(id)
            ? updatedBlog
            : blog
        )
      );

      setEditingBlog(null);
      setMessage("Blog updated successfully!");
    } catch (error) {
      console.log(error);
      setMessage("Unable to update blog.");
    }
  };

  return (
    <div className="dashboard-page">

      <div className="dashboard-header">
        <div>
          <p className="dashboard-label">BLOGSPACE</p>
          <h1>My Dashboard</h1>
          <p>
            Welcome back, {user?.name || user?.username || "Blogger"}!
          </p>
        </div>

        <button
          className="create-blog-btn"
          onClick={() => navigate("/create-blog")}
        >
          + Create New Blog
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span>Total Blogs</span>
          <h2>{blogs.length}</h2>
        </div>

        <div className="stat-card">
          <span>Account</span>
          <h2>{user?.name || user?.username || "User"}</h2>
        </div>
      </div>

      {message && (
        <p className="dashboard-message">{message}</p>
      )}

      <div className="blogs-section">
        <h2>My Blogs</h2>

        {loading ? (
          <p>Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <div className="empty-blogs">
            <h3>No blogs found</h3>
            <p>Start writing your first blog!</p>
          </div>
        ) : (
          <div className="dashboard-blog-grid">
            {blogs.map((blog) => {
              const id = blog._id || blog.id;

              return (
                <div className="dashboard-blog-card" key={id}>

                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="dashboard-blog-image"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}

                  <div>
                    <h3>{blog.title}</h3>

                    <p>
                      {blog.description || blog.content?.slice(0, 120)}
                    </p>
                  </div>

                  <div className="blog-card-actions">
                    <button
                      className="update-blog-btn"
                      onClick={() => handleEdit(blog)}
                    >
                      Update
                    </button>

                    <button
                      className="delete-blog-btn"
                      onClick={() => handleDelete(id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {editingBlog && (
        <div className="edit-blog-overlay">
          <form className="edit-blog-form" onSubmit={handleUpdate}>
            <h2>Update Blog</h2>

            <label>Blog Title</label>
            <input
              type="text"
              value={editingBlog.title}
              onChange={(e) =>
                setEditingBlog({
                  ...editingBlog,
                  title: e.target.value,
                })
              }
              required
            />

            <label>Description</label>
            <textarea
              value={editingBlog.description}
              onChange={(e) =>
                setEditingBlog({
                  ...editingBlog,
                  description: e.target.value,
                })
              }
            />

            <label>Content</label>
            <textarea
              className="blog-content-input"
              value={editingBlog.content}
              onChange={(e) =>
                setEditingBlog({
                  ...editingBlog,
                  content: e.target.value,
                })
              }
              required
            />

            <label>Image URL</label>
            <input
              type="url"
              placeholder="Paste image URL"
              value={editingBlog.image}
              onChange={(e) =>
                setEditingBlog({
                  ...editingBlog,
                  image: e.target.value,
                })
              }
            />

            {editingBlog.image && (
              <img
                src={editingBlog.image}
                alt="Blog Preview"
                className="edit-blog-image-preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            )}

            <div className="edit-form-actions">
              <button type="submit" className="update-blog-btn">
                Save Changes
              </button>

              <button
                type="button"
                className="cancel-edit-btn"
                onClick={() => setEditingBlog(null)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};

export default Dashboard;
