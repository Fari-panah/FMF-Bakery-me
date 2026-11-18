import { useState, useEffect } from "react"
import "./EditProduct.css"

const EditProduct = () => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: ""
    })
    const handleUploadImage = (e) => {
        const file = e.target.files[0]
        console.log(file)
    }
  return (
    <div className="edit-product-page">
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
          

          {error && (
            <p className="edit-product-error" role="alert">
              {error}
            </p>
          )}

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
