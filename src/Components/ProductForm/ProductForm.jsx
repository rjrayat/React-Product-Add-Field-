import React from 'react'


const ProductForm = ({productHandler}) => {

   

    const formHandler = e => {
        
        e.preventDefault()
        const name = e.target.name.value
        const price= e.target.price.value 
        const quantity = e.target.quantity.value
        const newProduct = {
            name, 
            price,
            quantity
        }

         if (name.length === 0 || price.length === 0 || quantity.length === 0) {
            alert('Plz provide info')
        }else{
            productHandler(newProduct)
        }
        
        

    }
  return (
    <div>
        <form onSubmit={formHandler} action="">
            <input type="text" name="name" id="" placeholder='Product Name' />
            <input type="text" name="price" id="" placeholder='Product Price' />
            <input type="text" name="quantity" id="" placeholder='Quantity' />

            <input type="submit" value="Add Product" />
            
        </form>
    </div>
  )
}

export default ProductForm