import { Link } from "react-router-dom";

const OrderConfirmation = () => {
  return (
    <div className="container">
      <h1>Thank you for your order!</h1>
      <p>Your payment was successful.</p>

      <Link to="/">
        Back to Home
      </Link>
    </div>
  );
};

export default OrderConfirmation;