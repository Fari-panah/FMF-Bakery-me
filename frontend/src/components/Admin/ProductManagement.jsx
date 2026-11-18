import "./ProductManagement.css"
import { useState, useEffect } from "react"

const ProductManagement = () => {
  const [product, setProduct] = useState([])
  const handleDeleteProduct = (id)=> {
    if(window.confirm(`Are you sure you want to delete the ${product.name}`)) {
      console.log(`deleted product ${product.id}`)
    }

  }
  const handleEditProduct = () => {

  }
  return (
    <div>
      <h1>Product Management</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (products.map(product => (
             <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>
              
            </tr>)
          )): (<tr> No found product</tr>)}
        </tbody>
      </table>
      
    </div>
  )
}

export default ProductManagement
