import { useNavigate, Link } from "react-router-dom"
import "./Cart.css"
import CartContent from "./CartContent"


const Cart = ({showCart, toggleCart }) => {
    const navigate = useNavigate()

    const handleContinueShopping = () => {
      toggleCart()
      navigate("/")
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

        <Link to="/checkout" className="checkout">Check Out</Link>
      </div>
        
      
    </div>
    
  )
}

export default Cart;