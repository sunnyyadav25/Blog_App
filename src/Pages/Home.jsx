
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../UserContext";
import "../Style/Home.css";

const blogs = [
  {
    id: 1,
    category: "Technology",
    title: "How AI Is Changing the Way We Build Websites",
    description:
      "Discover how artificial intelligence is transforming web development and making websites smarter.",
    author: "Rahul Sharma",
    date: "Oct 24, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
  },
  {
    id: 2,
    category: "Lifestyle",
    title: "Small Habits That Can Change Your Life",
    description:
      "Learn how small daily habits can improve your lifestyle, productivity and personal growth.",
    author: "Priya Verma",
    date: "Oct 22, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800",
  },
  {
    id: 3,
    category: "Programming",
    title: "Getting Started With the MERN Stack",
    description:
      "A beginner-friendly introduction to MongoDB, Express, React and Node.js.",
    author: "Aman Singh",
    date: "Oct 20, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
  },
];

function Home() {
  const { user } = useContext(UserContext);

  const writingPath = user ? "/create-blog" : "/register";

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

        <div className="blog-grid">
          {blogs.map((blog) => (
            <div className="blog-card" key={blog.id}>
              <img
                src={blog.image}
                alt={blog.title}
                className="blog-image"
              />

              <div className="blog-card-content">
                <span className="blog-category">
                  {blog.category}
                </span>

                <h3>{blog.title}</h3>

                <p>{blog.description}</p>

                <div className="blog-meta">
                  <span>{blog.author}</span>
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>

                <Link
                  to={`/blog/${blog.id}`}
                  className="read-blog-link"
                >
                  Read Article →
                </Link>
              </div>
            </div>
          ))}
        </div>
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
