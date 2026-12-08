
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
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "https://blog-server2-e29x.onrender.com/blog"
            );

            setBlogs(Array.isArray(response.data) ? response.data : response.data.blogs || []);
        } catch (err) {
            console.log(err);
            setError("Unable to load blogs. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async (value) => {
        setSearch(value);

        try {
            setError("");

            if (!value.trim()) {
                await fetchBlogs();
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
        <div className="blog-home">

            {/* Hero Section */}
            <section className="blog-hero">
                <div className="hero-content">
                    <p className="hero-label">WELCOME TO BLOGSPACE</p>

                    <h1>Discover Stories That Matter</h1>

                    <p className="hero-description">
                        Explore ideas, experiences and stories from
                        different writers. Discover something new
                        and share your own journey with the world.
                    </p>

                    <div className="hero-buttons">
                        {user && (
                            <Link to="/create-blog" className="hero-btn">
                                Write a Blog
                            </Link>
                        )}
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1455390582262-044cdead277a"
                        alt="Writing blog"
                    />
                </div>
            </section>

            {/* Blogs Section */}
            <section className="blogs-section" id="blogs">

                <div className="section-heading">
                    <p>OUR BLOGS</p>
                    <h2>Explore Latest Stories</h2>
                </div>

                {/* Search Bar */}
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
                            className="clear-search-btn"
                            onClick={() => handleSearch("")}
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
                    <div className="blog-grid">
                        {blogs.map((blog) => (
                            <div className="blog-card" key={blog._id}>

                                {blog.image && (
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="blog-image"
                                    />
                                )}

                                <div className="blog-card-content">

                                    <span className="blog-category">
                                        BLOGSPACE
                                    </span>

                                    <h3>{blog.title}</h3>

                                    <p>{blog.description}</p>

                                    <div className="blog-meta">
                                        <span>
                                            By {blog.author || "Blogger"}
                                        </span>
                                    </div>

                                    <Link
                                        to={`/blog/${blog._id}`}
                                        className="read-blog-link"
                                    >
                                        Read Full Article →
                                    </Link>

                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* Write Banner */}
            <section className="write-banner">
                <h2>Have a Story to Share?</h2>

                <p>
                    Create your own blog and share your thoughts
                    with the BlogSpace community.
                </p>

                {user && (
                    <Link to="/create-blog" className="write-banner-btn">
                        Start Writing
                    </Link>
                )}
            </section>

        </div>
    );
}

export default Home;
