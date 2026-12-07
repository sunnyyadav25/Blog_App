
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import UserContext from "../UserContext";
import "../Style/Home.css";

function Home() {
  const { user } = useContext(UserContext);

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const writingPath = user ? "/create-blog" : "/register";

  // Fetch all public blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(
          "https://blog-server2-e29x.onrender.com/blog"
        );

        const blogData = response.data.blogs || response.data;

        setBlogs(Array.isArray(blogData) ? blogData : []);

      } catch (err) {
        console.log("Fetch blogs error:", err);
        setError("Unable to load blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="blog-home">

      {/* Hero Section */}
      <header className="blog-hero" id="home">
        <div className="hero-content">
          <p className="hero-label">WELCOME TO BLOGSPACE</p>

          <h1>
            Share Your Ideas.
            <br />
            Inspire The World.
          </h1>

          <p className="hero-description">
            A place where ideas become stories. Explore interesting articles,
            share your knowledge and connect with creative minds.
          </p>

          <div className="hero-buttons">
            <a href="#blogs" className="hero-btn">
              Explore Blogs →
            </a>

            <Link to={writingPath} className="hero-btn">
              Write Your Idea →
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900"
            alt="Pen and notebook"
          />
        </div>
      </header>

      {/* Categories Section */}
      <section className="category-section" id="categories">
        <div className="section-heading">
          <p>EXPLORE TOPICS</p>
          <h2>Browse Categories</h2>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <h3>Technology</h3>
            <p>Explore the latest technology and innovations.</p>
          </div>

          <div className="category-card">
            <h3>Lifestyle</h3>
            <p>Ideas for better living and personal growth.</p>
          </div>

          <div className="category-card">
            <h3>Programming</h3>
            <p>Learn coding and improve your development skills.</p>
          </div>
        </div>
      </section>

      {/* Blogs Section */}
      <section className="blogs-section" id="blogs">
        <div className="section-heading">
          <p>OUR LATEST STORIES</p>
          <h2>Explore Recent Blogs</h2>
        </div>

        {loading ? (
          <p>Loading blogs...</p>
        ) : error ? (
          <p>{error}</p>
        ) : blogs.length === 0 ? (
          <p>No blogs available yet. Be the first to publish!</p>
        ) : (
          <div className="blog-grid">
            {blogs.map((blog) => (
              <div className="blog-card" key={blog._id}>

                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="blog-image"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}

                <div className="blog-card-content">

                  <h3>{blog.title}</h3>

                  <p>
                    {blog.description || blog.content?.slice(0, 150)}
                  </p>

                  <div className="blog-meta">
                    <span>{blog.author || "Blogger"}</span>
                  </div>

                  {/* Read Full Blog */}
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

      {/* Write Banner */}
      <section className="write-banner">
        <h2>Have Something Interesting to Share?</h2>

        <p>
          Turn your ideas into stories and share them with the BlogSpace
          community.
        </p>

        <Link to={writingPath} className="write-banner-btn">
          Start Writing →
        </Link>
      </section>

      {/* Footer */}
      <footer className="blog-footer">
        <h2>BlogSpace.</h2>

        <p>
          Share your ideas, explore stories and inspire the world.
        </p>

        <p>© 2026 BlogSpace. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;
