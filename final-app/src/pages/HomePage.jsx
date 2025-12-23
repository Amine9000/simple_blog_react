import React, { useState, useEffect } from "react";
import "../css/HomePage.css";
import { Link } from "react-router";

const HomePage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("http://localhost:3000/posts");
        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }
        const data = await response.json();
        setPosts(data.slice(0, 20)); // Limit to 20 posts for better performance
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleDeleteLocal = (id) => {
    setPosts(posts.filter((post) => post.id !== id));
  };

  if (loading) return <div className="loading">Loading posts...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="homepage">
      <h2>All Posts</h2>
      <div className="posts-grid">
        {posts.map((post) => (
          <div className="post-card" key={post.id}>
            <Link to={`/post/${post.id}`} className="post-link">
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body.substring(0, 100)}...</p>
              <div className="post-meta">
                <span className="post-id">Post ID: {post.id}</span>
                <span className="user-id">User ID: {post.userId}</span>
              </div>
            </Link>
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteLocal(post.id);
              }}
            >
              Delete (Local)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
