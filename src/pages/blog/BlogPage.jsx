import React, { use } from 'react'
import PostCard from './PostCard';
import { useEffect, useState } from 'react';

const BlogPage = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
    const apiUrl ="http://localhost:3090/posts/all-posts"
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
  return (
    <div className='container mt-5'>
        <h1 className='text-primary mt-3'>Welcome to our Blogs</h1>
        <p className='text-secondary'>Stay updated with the latest news and articles from our experts.</p>
        <div className='row'>
            {/* Blog posts will be rendered here */}
            {posts.map((post) => (
                <div className='col-md-4 mb-4' key={post.id}>
                    <PostCard post={post} />
                </div>
            ))}
        </div>
    </div>
  )
}

export default BlogPage