
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import UserContext from "../UserContext";
import "../Style/Home.css";

function Home() {
    const { user } = useContext(UserContext);

    const [blogs, setBlogs] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    "https://blog-server2-e29x.onrender.com/blog"
                );

                setBlogs(
                    Array.isArray(response.data)
                        ? response.data
                        : response.data.blogs || []
                );
            } catch (err) {
                console.log(err);
                setError("Unable to load blogs. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    const handleSearch = async (value) => {
        setSearch(value);

        try {
            setError("");

            if (!value.trim()) {
                const response = await axios.get(
                    "https://blog-server2-e29x.onrender.com/blog"
                );

                setBlogs(
                    Array.isArray(response.data)
                        ? response.data
                        : response.data.blogs || []
                );

                return;
            }

            const response = await axios.get(
                "https://blog-server2-e29x.onrender.com/blog/search",
                {
                    params: { q: value }
                }
            );

            setBlogs(
                Array.isArray(response.data)
                    ? response.data
                    : response.data.blogs || []
            );
        } catch (err) {
            console.log(err);
            setError("Search failed. Please try again.");
        }
    };

    return (
        <div className="home-page">

            <section className="home-hero">
                <h1>Discover Stories That Matter</h1>

                <p>
                    Explore ideas, experiences and stories from
                    different writers.
                </p>

                {user && (
                    <Link to="/create-blog" className="create-blog-btn">
                        Write a Blog
                    </Link>
                )}
            </section>

            <section className="blogs-section">

                <div className="blogs-heading">
                    <h2>Explore Blogs</h2>
                    <p>Discover the latest stories from our community.</p>
                </div>

                <div className="blog-search-container">
                    <input
                        type="text"
                        placeholder="Search by title, description or author..."
                        value={search}
                        onChange={(e) => handleSearch(e.target.value)}
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => handleSearch("")}
                            className="clear-search-btn"
                        >
                            Clear
                        </button>
                    )}
                </div>

                {loading ? (
                    <h3 className="blog-message">Loading blogs...</h3>
                ) : error ? (
                    <h3 className="blog-message">{error}</h3>
                ) : blogs.length === 0 ? (
                    <div className="no-blogs">
                        <h3>No blogs found!</h3>
                        <p>Try searching with another keyword.</p>
                    </div>
                ) : (
                    <div className="blogs-grid">

                        {blogs.map((blog) => (
                            <div className="blog-card" key={blog._id}>

                                {blog.image && (
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="blog-card-image"
                                    />
                                )}

                                <div className="blog-card-content">

                                    <span className="blog-author">
                                        By {blog.author || "Blogger"}
                                    </span>

                                    <h3>{blog.title}</h3>

                                    <p>{blog.description}</p>

                                    <Link
                                        to={`/blog/${blog._id}`}
                                        className="read-article-btn"
                                    >
                                        Read Full Article →
                                    </Link>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </section>
        </div>
    );
}

export default Home;
