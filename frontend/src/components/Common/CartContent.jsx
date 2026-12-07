//import menuItems from "../../menuItems"
import productService from "../../../services/productService"
import { selectCartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        selectTotalPrice, } from "../../redux/slices/cartSlice";
import { useDispatch, useSelector } from "react-redux"
import "./Cart.css";
import { addToCart } from "../../redux/slices/cartSlice"

const CartContent = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const totalPrice = useSelector(selectTotalPrice)

  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id))
  }

  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id))
  }
  const handleRemove = (id) => {
    dispatch(removeFromCart(id))
  }
  return (
    <div>
        {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
             
              <img
                src={item.image}
                alt={item.name || "Unnamed Product"}
                className="cart-item-image"
              />

              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name || "Unnamed Product"}</h3> 

                <div className="quantity-controls">
                  <button className="quantity-btn"
                    onClick={() => handleDecrease(item.id)}
                    disabled={item.quantity === 1}
                  >-</button>
                 
                  <span className="quantity-number">{item.quantity}</span>

                  <button className="quantity-btn"
                    onClick={() => handleIncrease(item.id)}
                  >+</button>
                </div>
          
                <button className="remove-button" onClick={() => handleRemove(item.id)}>🗑️</button>
                 <p className="cart-item-price">
                € {item.price ? (item.price * item.quantity).toFixed(2) : "0.00"}
              </p>
              </div>
        
            </div >
           
          ))
           )} 
          <div>
               <h3 className="subtotal">
               Sub Total: € {totalPrice.toFixed(2)}
              </h3> 
            </div>  
      
    </div>
  )}

export default CartContent
