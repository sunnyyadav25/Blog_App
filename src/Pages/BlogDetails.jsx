
import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import UserContext from "../UserContext";
import "../Style/BlogDetails.css";

function BlogDetails() {
    const { id } = useParams();
    const { user } = useContext(UserContext);

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const response = await axios.get(
                    `https://blog-server2-e29x.onrender.com/blog/${id}`
                );

                setBlog(response.data);
            } catch (err) {
                console.log(err);
                setError("Unable to load this blog.");
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    if (loading) {
        return <div className="blog-details-message">Loading blog...</div>;
    }

    if (error || !blog) {
        return (
            <div className="blog-details-message">
                <h2>{error || "Blog not found"}</h2>
                <Link to="/">Go Back Home</Link>
            </div>
        );
    }

    // Check blog ownership
    const isOwner =
        user &&
        user._id &&
        blog.userId &&
        user._id.toString() === blog.userId.toString();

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

                            <Link
                                to="/dashboard"
                                className="blog-dashboard-btn"
                            >
                                Manage Blog
                            </Link>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default BlogDetails;
