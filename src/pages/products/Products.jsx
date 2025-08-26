import React from 'react'
import products from '../../../products'
import ProductCard from '../../components/ProductCard'
const Products = () => {
  return (
    <div className='container mt-5'>
        <h1 className='text-primary mt-3' >Our Awesome Home Listings</h1>
        <div className='row'>
            {products.map(product => (
                <div className='col-md-4 mb-4' key={product.id}>
                    <ProductCard product={product} />
                </div>
            ))}
        </div>
    </div>
  )
}

export default Products