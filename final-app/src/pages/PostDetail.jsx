import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import "../css/PostDetail.css";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const postResponse = await fetch(`http://localhost:3000/posts/${id}`);

        if (!postResponse.ok) {
          throw new Error("Failed to fetch post data");
        }

        const postData = await postResponse.json();

        setPost(postData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    try {
      // Note: JSONPlaceholder doesn't actually delete, but simulates it
      const response = await fetch(`http://localhost:3000/posts/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Post deleted successfully (simulated)");
        navigate("/");
      } else {
        throw new Error("Failed to delete post");
      }
    } catch (err) {
      alert("Error deleting post: " + err.message);
    }
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) return <div className="loading">Loading post details...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!post) return <div className="error">Post not found</div>;

  return (
    <div className="post-detail">
      <button className="back-btn" onClick={handleGoBack}>
        Back to Posts
      </button>

      <div className="post-detail-card">
        <h2 className="post-detail-title">{post.title}</h2>
        <div className="post-meta">
          <span className="post-id">Post ID: {post.id}</span>
          <span className="user-id">User ID: {post.userId}</span>
        </div>
        <p className="post-detail-body">{post.body}</p>

        <div className="actions">
          <button className="delete-post-btn" onClick={handleDelete}>
            Delete Post
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
