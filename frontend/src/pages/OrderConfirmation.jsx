import { Link } from "react-router-dom"
import "./OrderConfirmation.css"
const OrderConfirmation = () => {
  return (
    <div className="order-confirmation">
      <div className="confirmation-card">

        <div className="confirmation-icon">
          ✓
        </div>

        <h1>Thank you for your order!</h1>

        <p>
          Your order has been successfully placed.
          We appreciate your support and hope you enjoy
          your delicious bakery treats!
        </p>

        <Link to="/" className="confirmation-home-link">
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default OrderConfirmation
