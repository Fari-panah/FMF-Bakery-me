import "./Checkout.css";
import PayPalButton from "../components/Common/PayPalButton";
import OrderSummary from "../components/Common/OrderSummary"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
const Checkout = () => {
    const navigate = useNavigate()
    const [checkoutId, setCheckoutId] = useState(null)
    const [shippingAddress, setShippingAddress] = useState({
        firstName: "",
        lastName: "",
        address:"",
        city: "",
        postalCode: "",
        country: "",
        phone: ""
    })
  const handleCheckout = (e) => {
    e.preventDefault();

    console.log("Proceed to payment");
  };
  const handlePaymentSuccess = (details) => {
    console.log("Payment Successful", details)
    navigate("/order-confirmation")
  }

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
              placeholder="user@example.com"
            />
          </div>

          <h3>Delivery</h3>

          <div className="row">
            <div className="form-group">
              <label>First Name</label>
              <input 
                type="text"
                value={shippingAddress.firstName} 
                onChange={(e) => e.target.value}
                />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input 
                type="text" 
                value={shippingAddress.lastName}
                onChange={(e) => e.target.value}/>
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
          <h3>Pay with Paypal</h3>
          <PayPalButton  amount={100} onSuccess={handlePaymentSuccess} onError= {(err)=> alert("Payment failed. Try again.")}/>

        </form>
      </div>
      <OrderSummary />

     

    </div>
  );
};

export default Checkout;