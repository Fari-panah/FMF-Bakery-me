import "./OrderSummary.css";
import { useSelector } from "react-redux"
import { selectCartItems, selectTotalPrice } from "../../redux/slices/cartSlice"
const OrderSummary = () => {
  const cartItems = useSelector(selectCartItems)
  const totalPrice = useSelector(selectTotalPrice)
  

  return (
    <div className="order-summary checkout-right">
      <h2>Order Summary</h2>

      {cartItems.map((item) => (
        <div key={item.id} className="order-item">
          <img src={item.image} alt={item.name} />

          <div>
            <h4>{item.name}</h4>
            <p>Qty: {item.quantity}</p>
          </div>

          <span>
            € {(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      ))}

      <hr />

      <div className="summary-row">
        <span>Subtotal</span>
        <span>€ {totalPrice.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span>FREE</span>
      </div>

      <div className="summary-row total">
        <span>Total Price</span>
        <span>€ {totalPrice.toFixed(2)}</span>
      </div>
    </div>
  )
}

export default OrderSummary