import React from 'react'

const ProductTable = ({data}) => {
    console.log(data)
  return (
    <div>
        <h2> Product : {data.length} </h2>
        <table style={{width:600}}>
            <thead>
                <tr>
                    <th>Serial</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Quantity</th>
                </tr>
            </thead>
            <tbody> 
                
                
                    {
                        data.map((item, index) => <tr key={index}>
                            <td>{index + 1 }</td>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                            <td>{item.quantity}</td>
                        </tr>)
                    }
                
            </tbody>            
        </table>
    </div>
  )
}

export default ProductTable