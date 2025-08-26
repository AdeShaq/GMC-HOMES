import React from 'react'
import Card from 'react-bootstrap/Card';
import CustomBtn from './CustomBtn'

const ProductCard = ({ product }) => {  
  return (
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
  )
}

export default ProductCard
