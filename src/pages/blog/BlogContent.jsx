// Example BlogDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const BlogContent = ({ post }) => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const apiUrl = `http://localhost:3090/posts/single-post/${post._id}`;
      const response = await fetch(apiUrl);
      const data = await response.json();

      if (data) {
        setLoading(false)
        setPosts(data.posts);
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  const [loading, setLoading] = useState(true);

  console.log("Fetched posts:", posts);

  return(
    <div key={post._id}>
      <h2 className='text-primary mb-3'>{post.title}</h2>
      <img src={post.postImg} alt={post.title} />
      <p className='text-secondary'>{post.category}</p>
      <p className='text-secondary'>{post.tags}</p>
      <p>{post.content}</p>
    </div>
  )
};

export default BlogContent;