import { useNavigate } from "react-router-dom"
import "./Cart.css"
import CartContent from "./CartContent"
import { useSelector } from "react-redux"
import { selectCurrentUser } from "../../redux/slices/authSlice"
import { selectCartItems } from "../../redux/slices/cartSlice"

const Cart = ({showCart, toggleCart }) => {
    const navigate = useNavigate()
    const currentUser = useSelector(selectCurrentUser)
    const cartItems = useSelector(selectCartItems)
    const handleContinueShopping = () => {
      toggleCart()
      navigate("/")
    }

    const handleCheckout = ()=> {

    if (cartItems.length === 0) {
        setErrorMessage("Your cart is empty")
        return
    }
       if (!currentUser?.token) {
        navigate("/login")
      } else {
        navigate("/checkout")
      }

        }
 
  return (
  
    <div className="cart-container">
     
      <div className="cart-header">
        <h2>🛒 My Cart</h2>
        <button className="close-button" onClick={toggleCart}>x</button>
      </div>
      {/*scrollable contents */}
      <div className="cart-content">
        <CartContent />
      </div>

      <div className="cart-buttons">
        <button className="continue-shopping" 
          onClick={handleContinueShopping}
        >
          Continue Shopping 
        </button>

        <button className="checkout" onClick={handleCheckout}>Check Out</button>
      </div>
        
      
    </div>
    
  )
}

export default Cart;