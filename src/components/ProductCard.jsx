import React from 'react'
import Card from 'react-bootstrap/Card';
import CustomBtn from './CustomBtn'
import { Link } from "react-router-dom";


const ProductCard = ({ product }) => {  
  return (
    <Link to={`/products/${product.id}`} >
    <Card className="h-100">
      <Card.Img variant="top" src={product.imgUrl} />
      <Card.Body>
        <Card.Title>{product.description}</Card.Title>
        <Card.Text>
          Price: ${product.price}
        </Card.Text>
        <CustomBtn bgColor='blue'>Buy Now</CustomBtn>
      </Card.Body>
    </Card>
    </Link>
  )
}

export default ProductCard
