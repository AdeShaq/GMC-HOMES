import React from 'react'
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import CustomBtn from '../../components/CustomBtn';

const PostCard = ({ post }) => {
  const styles = {
    card: {
      height: '100%',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.2s ease-in-out',
      border: 'none',
      borderRadius: '5px',
      overflow: 'hidden',
    },
    img: {
      height: '200px',
      objectFit: 'cover',
    },
    title: {
      fontWeight: 'bold',
    },
    category: {
      color: '#6c757d',
      fontSize: '0.9rem',
    },
    date: {
      color: '#6c757d',
      fontSize: '0.8rem',
    }
  }
  return (
    // <div style={styles.card}>
    //     <img style={styles.img} src={post.imgUrl || ''} alt={post.title} />

    //     <h2 style={styles.title}>{post.title}</h2>

    //     <p style={styles.category}>{post.category}</p>

    //     <p style={styles.date}>{new Date(post.date).toLocaleDateString()}</p>
    // </div>

    <Card className="h-100 shadow-sm border-0">
      <Link to={`/blog/${post.id || 1}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <Card.Img variant="top" src={post.postImg} style={{ height: '200px', objectFit: 'cover' }} alt={post.title} />
        <Card.Body>
          <Card.Title className="fw-bold">{post.title}</Card.Title>
          <Card.Text as="div">
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>
              Category: {post.category}
            </p>
          </Card.Text>
        </Card.Body>
      </Link>
      <Card.Footer className="bg-transparent border-top-0 d-flex justify-content-between align-items-center">
        <small className="text-muted">
          {post.date && !isNaN(new Date(post.date))
            ? new Date(post.date).toLocaleDateString()
            : new Date().toLocaleDateString()}
        </small>
        <Link to={`/blog/${post._id}`}>
          <CustomBtn to={`/blog/${post._id}`} as={Link}>Read More</CustomBtn>
        </Link>
      </Card.Footer>
    </Card>
  )
}

export default PostCard;
