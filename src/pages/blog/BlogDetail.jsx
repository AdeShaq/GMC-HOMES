import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Comment from './Comment';

const BlogDetail = () => {
  const { id } = useParams(); // Get the post ID from the URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const apiUrl = `http://localhost:3090/posts/single-post/${id}`;
        const response = await fetch(apiUrl);
        const data = await response.json();
        setPost(data.post); // Assuming your BE returns { post: {...} }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    // WHERE WE GET OUR POST ID
    fetchPost();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found.</div>;

  return (
 <>
      <div className="container mt-5">
        <h2 className="text-primary mb-3">{post.title}</h2>
        <img src={post.postImg} alt={post.title} style={{ maxWidth: '100%', height: 'auto' }} />
        <p className="text-secondary">Category: {post.category}</p>
        <p className="text-secondary">Tags: {Array.isArray(post.tags) ? post.tags.join(', ') : post.tags}</p>
        <p>{post.content}</p>
        <small className="text-muted">
          {post.date && !isNaN(new Date(post.date))
            ? new Date(post.date).toLocaleDateString()
            : ''}
        </small>
      </div>
      <div key={post._id}>
        <Comment postId={post._id} />
      </div>
    </>
  );
};

export default BlogDetail;