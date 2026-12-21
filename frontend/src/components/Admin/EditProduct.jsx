import { useState, useEffect } from "react"
import { useSelector, useDispatch} from "react-redux"
import { selectProducts,  updateProduct } from "../../redux/slices/adminSlice"
import { selectCurrentUser } from "../../redux/slices/authSlice"
import { useParams, useNavigate} from "react-router-dom";
import adminService from "../../services/adminService"
import "./EditProduct.css"

const EditProduct = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const currentUser = useSelector(selectCurrentUser)
  const token = currentUser?.token
  const { id } = useParams()
  const products = useSelector(selectProducts)
  const product = products.find(p => p.id === id)
  const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: ""
    })
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        description: product.description || "",
        price: product.price ?? "",
        category: product.category || "",
        image: product.image || "",
      })
    }
  }, [product])

    
  const handleUploadImage = (e) => {
        const file = e.target.files[0]
        console.log(file)
    }
    const handleChange = (e) => {
      const { name, value } = e.target

      setFormData((prev) => ({
        ...prev,
        [name]: value
      }))
    }

    const handleSubmit = async(e) => {
      e.preventDefault()
      if (!token) {
      setError("You must be logged in.")
      return
      }

      const price = Number(formData.price)
      if (
        formData.price === "" ||
        !Number.isFinite(price) ||
        price < 0
      ) {
        setError("Please enter a valid price.")
        return
      }
      try {
        setSaving(true)
        setError(null)

        const updatedData = {
          ...formData,
          price,
      }

      const updatedProduct = await adminService.updateProduct(
        updatedData,
        id,
        token
        )
        dispatch(updateProduct(updatedProduct))
        navigate("/admin/products")
        
        
      } catch (error) {
        setError("Failed to update product.")
        
      }finally {
      setSaving(false);
    }
 }
 
  return (
    <div className="edit-product-page">

          {error && (
            <p className="edit-product-error" role="alert">
              {error}
            </p>
          )}
      <h1>Edit Product</h1>

      <div className="edit-product-container">
        <form onSubmit={handleSubmit}>

          <div className="edit-product-field">
            <label htmlFor="name">Product Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            
            />
          </div>

          <div className="edit-product-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              value={formData.description}
              onChange={handleChange}
             
            />
          </div>

          <div className="edit-product-field">
            <label htmlFor="price">Price (€)</label>
            <input
              type="number"
              id="price"
              name="price"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
             
            />
          </div>

          <div className="edit-product-field">
            <label htmlFor="category">Category</label>
            <input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
             
            />
          </div>

          <div className="edit-product-field">
            <label htmlFor="image">Upload Image</label>
            <input
              type="file"
              value={formData.image}
              onChange={handleUploadImage}
            />
          </div>

          
            <div className="edit-product-image-section">
              <p>Current Product Image</p>
              <div className="edit-product-preview" >
                {Product.image.map((image, index)=> <img src={image.url}/>)}

             </div>
             </div>
          <button
            type="submit"
            className="update-product-btn"
            disabled={saving}
          >
            {saving ? "Updating..." : "Update Product"}
          </button>

        </form>
      </div>
    </div>
  )
}

export default EditProduct
