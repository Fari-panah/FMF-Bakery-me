import "./Checkout.css";
import PayPalButton from "../components/Common/PayPalButton";
import OrderSummary from "../components/Common/OrderSummary"
import {
    selectCartItems,
    selectTotalPrice,
    clearCart
} from "../redux/slices/cartSlice"

import {
    selectCurrentUser
} from "../redux/slices/authSlice"
import { addOrder } from "../redux/slices/orderSlice"
import {useDispatch, useSelector } from "react-redux"
import orderService from "../../services/orderService"
import { useNavigate } from "react-router-dom";
import { useState } from "react";
const Checkout = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const currentUser = useSelector(selectCurrentUser)
    const cartItems = useSelector(selectCartItems)
    const totalPrice = useSelector(selectTotalPrice)
    const [loading, setLoading] = useState(false)
    const [errorMessage, setErrorMessage] = useState(null)
    const [checkoutId, setCheckoutId] = useState(null)
    const [deliveryMethod, setDeliveryMethod] = useState("pickup")
    const [paymentMethod, setPaymentMethod] = useState("cash")
    const [shippingAddress, setShippingAddress] = useState({
        address:"",
        city: "",
        postalCode: "",
        country: "",
    })

  const handleCheckout = async(e) => {
    e.preventDefault()
     if (!currentUser?.token) {
        navigate("/login")
        return
    }

    if (cartItems.length === 0) {
        setErrorMessage("Your cart is empty")
        return
    }
    try {
      setLoading(true)

      const orderData = {
        user: currentUser,
        orderItems: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity
        })),

        deliveryMethod,

        shippingAddress:
          deliveryMethod === "delivery"
              ? shippingAddress
              : undefined,

        paymentMethod,
        totalPrice,

         }
         const createdOrder = await orderService.create(
          orderData,
          currentUser.token
        )
         dispatch(addOrder(createdOrder))
         dispatch(clearCart())
         setLoading(false)
         navigate("/order-confirmation")
      
    } catch (error) {
      setErrorMessage("Checkout failed")
    
  }
}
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
              value={currentUser?.email || ""}
            />
          </div>

          <h3>Delivery</h3>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              value={shippingAddress.address}
              onChange={(e) =>
                setShippingAddress({
                  ...shippingAddress,
                  address: e.target.value,
                })
              }
            />
          </div>

          <div className="row">
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                value={shippingAddress.city}
                onChange={(e) =>
                  setShippingAddress({
                    ...shippingAddress,
                    city: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Postal Code</label>
              <input 
                type="text"
                value={shippingAddress.postalCode}
                onChange={(e) => 
                  setShippingAddress({
                    ...shippingAddress,
                    postalCode: e.target.value,

                  })
                } />
            </div>
          </div>

          <div className="form-group">
            <label>Country</label>
            <input 
                type="text"
                value={shippingAddress.country}
                onChange={(e) => 
                  setShippingAddress({
                    ...shippingAddress.address,
                    country: e.target.value
                  })

                }/>
          </div>

          <button type="submit" className="checkout-btn">
            Continue to Payment
          </button>
          <h3>Pay with Paypal</h3>
          <PayPalButton  amount={totalPrice} onSuccess={handlePaymentSuccess} onError= {(err)=> alert("Payment failed. Try again.")}/>

        </form>
      </div>
      <OrderSummary />

     

    </div>
  );
};

export default Checkout;