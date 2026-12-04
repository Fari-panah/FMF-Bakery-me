import { createSlice } from "@reduxjs/toolkit";

const loadCartFromStorage = () => {
    const storedCart = localStorage.getItem("cart")
    return storedCart ? JSON.parse(storedCart) : { cartItems: []}
}
//helper function to save cart
const saveCartToStorage = (cart) => {
    localStorage.setItem("cart", JSON.stringify(cart))
}

const cartSlice = createSlice({
    name: "cart",

    initialState: 
        loadCartFromStorage(),  

    

    reducers: {
        addToCart: (state, action) => {
            const product = action.payload

            const existingItem = state.cartItems
            .find(item => item.id === product.id)

            if (existingItem) {
                existingItem.quantity += 1
            }else {
                state.cartItems.push({
                    ...product,
                    quantity: 1
                })
            }
            saveCartToStorage(state)
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.
            filter(item => item.id !== action.payload)
        },
        clearCart: (state) => {
            state.cartItems = []
            saveCartToStorage(state)
        },

        increaseQuantity: (state, action) => {
            const item = state.cartItems
            .find(item => item.id === action.payload)

            if(item){
                item.quantity += 1
            }
            saveCartToStorage(state)

        },
        decreaseQuantity: (state, action) => {
            const item = state.cartItems
            .find(item => item.id === action.payload)

            if(item && item.quantity > 1){
                item.quantity -= 1
            }


        }
    }
})
export const {
  addToCart,
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity
} = cartSlice.actions

export default cartSlice.reducer
// Get all cart items
export const selectCartItems = (state) => state.cart.cartItems

export const selectTotalQuantity = (state) =>
    state.cart.cartItems.reduce(
        (total, item) => total + item.quantity,0 )
export const selectTotalPrice = (state) => state.cart.cartItems.reduce(
    (total, item) => total +item.price * item.quantity, 0 )
