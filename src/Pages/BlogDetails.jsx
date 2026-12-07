
import React, { useContext, useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import UserContext from "../UserContext";
import "../Style/BlogDetails.css";

function BlogDetails() {
    const { id } = useParams();
    const { user } = useContext(UserContext);
    const navigate = useNavigate();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `https://blog-server2-e29x.onrender.com/blog/${id}`
                );

                setBlog(response.data);

            } catch (err) {
                console.log("Blog fetch error:", err.response?.data || err.message);
                setError(
                    err.response?.status === 404
                        ? "Blog not found."
                        : "Unable to load blog. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    // Check whether logged-in user owns this blog
    const isOwner =
        user &&
        blog &&
        user._id &&
        blog.userId &&
        String(user._id) === String(blog.userId);

    if (loading) {
        return (
            <div className="blog-details-message">
                <h2>Loading Blog...</h2>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className="blog-details-message">
                <h2>{error || "Blog not found"}</h2>
                <Link to="/">Back to Home</Link>
            </div>
        );
    }

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `https://blog-server2-e29x.onrender.com/blog/delete/${id}`,
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            alert("Blog deleted successfully!");
            navigate("/");

        } catch (err) {
            console.log(err);
            alert("Unable to delete blog.");
        }
    };

    return (
        <div className="blog-details-page">

            <div className="blog-details-container">

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>

                {blog.image && (
                    <img
                        src={blog.image}
                        alt={blog.title}
                        className="blog-details-image"
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                        }}
                    />
                )}

                <div className="blog-details-content">

                    <div className="blog-details-meta">
                        <span>By {blog.author || "Blogger"}</span>
                    </div>

                    <h1>{blog.title}</h1>

                    <p className="blog-details-description">
                        {blog.description}
                    </p>

                    <div className="blog-full-content">
                        {blog.content}
                    </div>

                    {isOwner && (
                        <div className="blog-owner-actions">

                            <Link
                                to="/dashboard"
                                className="blog-edit-btn"
                            >
                                Edit Blog
                            </Link>

                            <button
                                onClick={handleDelete}
                                className="blog-delete-btn"
                            >
                                Delete Blog
                            </button>

                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default BlogDetails;
