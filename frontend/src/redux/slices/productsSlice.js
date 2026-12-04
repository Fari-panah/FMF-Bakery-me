import { createSlice } from "@reduxjs/toolkit";

const productsSlice = createSlice({
    name: "products",

    initialState: {
        products: [],
        selectedProduct: null, // store the details of the single product
        bestSellers: []
       
    },

   reducers: {
    // Save all products
    setProducts: (state, action) => {
      state.products = action.payload
    },

    // Save one selected product
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload
    },
    setBestSellers: (state, action) => {
      state.bestSellers = action.payload
    },

    // Add a new product
    addProduct: (state, action) => {
      state.products.push(action.payload)
    },

    // Update an existing product
    updateProduct: (state, action) => {
      const updatedProduct = action.payload

      state.products = state.products.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
       if (state.selectedProduct?.id === updatedProduct.id) {
        state.selectedProduct = updatedProduct
      }
    },

    // Remove a product
    removeProduct: (state, action) => {
      state.products = state.products.filter(
        (product) => product.id !== action.payload
      )
      if (state.selectedProduct?.id === action.payload) {
        state.selectedProduct = null
      }
    }
  }
})

export const {
  setProducts,
  setSelectedProduct,
  setBestSellers,
  addProduct,
  updateProduct,
  removeProduct
} = productsSlice.actions

export default productsSlice.reducer

export const selectProducts = (state) => state.products.products
export const selectSelectedProduct = (state) => state.products.selectedProduct


