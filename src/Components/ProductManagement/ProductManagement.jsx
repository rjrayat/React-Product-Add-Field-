import React from 'react'
import ProductForm from '../ProductForm/ProductForm'
import ProductTable from '../ProductTable/ProductTable'
import { useState } from 'react'

const ProductManagement = () => {

  const [product, setProduct] = useState([])

  const productHandler = (item) =>{
   const newProduct = [...product, item]
   
   setProduct(newProduct)
  }
  return (
    <div>
        <ProductForm productHandler={productHandler}></ProductForm>
        <ProductTable data={product}></ProductTable>
    </div>
  )
}

export default ProductManagement