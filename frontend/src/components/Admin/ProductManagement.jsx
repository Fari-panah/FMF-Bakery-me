import "./ProductManagement.css"
import { useState, useEffect } from "react"
import { useSelector, useDispatch} from "react-redux"
import { selectCurrentUser } from "../../redux/slices/authSlice"
import { selectProducts, setProducts, deleteProduct } from "../../redux/slices/adminSlice"
import adminService from "../../../services/adminService"
import { useNavigate } from "react-router-dom"

const ProductManagement = () => {
  const [errorMessage, setErrorMessage] = useState(null)
  const [loading, setLoading] = useState(false)
  const products = useSelector(selectProducts)
  const currentUser = useSelector(selectCurrentUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const token = currentUser?.token
  const isAdmin = currentUser?.role === "admin"
  //fetch products from backend
  useEffect(()=> {
    const fetchProducts = async() => {
      try {
        if (isAdmin && token){
          setLoading(true)
          const products = await adminService.getAllProduct(token)
          dispatch(setProducts(products))
        }else{
              setLoading(false)
              setErrorMessage("Validation error!")
            }
      } catch (error) {
        setErrorMessage("Failed to fetch products")
        
      }finally{
            setLoading(false)
        }}
        fetchProducts()

  }, [isAdmin, token, dispatch])

  const handleDeleteProduct = async(product)=> {
     if(!isAdmin || !token){
            return
        }
    if(!window.confirm(`Are you sure you want to delete the ${product.name}`)) {
      return
    }
    try {
      await adminService.removeProduct(product.id, token)
      dispatch(deleteProduct(product.id))
      
    } catch (error) {
        setErrorMessage("Failed to delete product")
    }

  }
  const handleEditProduct = (product) => {
    navigate(`/admin/products/${product.id}/edit`)

  }
  return (
    <div className="product-management">
      <h1>Product Management</h1>
      {errorMessage && (
      <p className="product-error" role="alert">
        {errorMessage}
      </p>
    )}
     <div className="product-table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
           {loading ? (
                    <tr>
                        <td colSpan={4} className="empty-state">
                            Loading products...
                        </td>
                    </tr>
                ): products.length === 0 ? (
                    <tr>
                        <td colSpan={7} className="empty-state">
                                    No products found.
                                </td>
                    </tr>
                ): (
             products.map(product => (
             <tr key={product.id}>
              <td className="product-name">{product.name}</td>
              <td>{product.price}</td>
              <td>{product.category}</td>
              <td>
  <div className="product-actions">
    <button
      className="product-edit-btn"
      onClick={() => handleEditProduct(product)}
    >
      Edit
    </button>

    <button
      className="product-delete-btn"
      onClick={() => handleDeleteProduct(product)}
    >
      Delete
        </button>
      </div>
    </td>
              
             </tr>)
          ))}
        </tbody>
      </table>
      </div>
      
    </div>
  )
}

export default ProductManagement
