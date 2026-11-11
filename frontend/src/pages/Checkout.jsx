import "./Checkout.css";
import OrderSummary from "../components/Common/OrderSummary"
const Checkout = () => {
  const handleCheckout = (e) => {
    e.preventDefault();

    console.log("Proceed to payment");
  };

  return (
    <div className="checkout-container">

      <div className="checkout-left">
        <h1>CHECKOUT</h1>

        <form onSubmit={handleCheckout}>

          <h3>Contact Details</h3>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="admin@example.com"
            />
          </div>

          <h3>Delivery</h3>

          <div className="row">
            <div className="form-group">
              <label>First Name</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-group">
            <label>Address</label>
            <input type="text" />
          </div>

          <div className="row">
            <div className="form-group">
              <label>City</label>
              <input type="text" />
            </div>

            <div className="form-group">
              <label>Postal Code</label>
              <input type="text" />
            </div>
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input type="text" />
          </div>

          <button type="submit" className="checkout-btn">
            Continue to Payment
          </button>

        </form>
      </div>
      <OrderSummary />

     

    </div>
  );
};

export default Checkout;