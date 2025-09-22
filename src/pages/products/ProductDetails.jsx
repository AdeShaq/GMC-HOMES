import React from 'react'
import { useParams } from "react-router-dom"
import products from "../../../products"; // Import the product data
import { Link } from 'react-router-dom';

const ProductDetails = () => {
    const { id } = useParams();

    // Find the product in the array whose `id` matches the `id` from the URL.
    // We use Number(id) because the id from the URL is a string, but in your data it's likely a number.
    const product = products.find(p => p.id === Number(id));

    // What if the product isn't found? (e.g., a bad URL like /products/999)
    if (!product) {
        return <h1 className='container mt-5'>Product not found!</h1>
    }

  return (
    <main className='container mt-5'>
        <Link to={`/products`} className='btn btn-primary mb-3 text-white'>Back to Products</Link>
        <div className='row'>
            <div className='col-md-6'>
                <img src={product.imgUrl} alt={product.name} className="img-fluid h-auto rounded shadow-sm" />
                <h1>{product.name}</h1>
                <p>{product.description}</p>
                <h2>${product.price}</h2>
                {/* You can add an "Add to Cart" button or anything else you want here! */}
            </div>
        </div>
    </main>
  )
}

export default ProductDetails
