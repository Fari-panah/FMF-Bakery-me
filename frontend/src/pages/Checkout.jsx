import "./Checkout.css";
import PayPalButton from "../components/Common/PayPalButton";
import OrderSummary from "../components/Common/OrderSummary"
import {
    selectCartItems,
    selectTotalPrice,
    clearCart
} from "../redux/slices/cartSlice"

import { selectCurrentUser } from "../redux/slices/authSlice"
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

    if (cartItems.length === 0) {
        setErrorMessage("Your cart is empty")
        return
    }
     if (
      deliveryMethod === "delivery" &&
      (!shippingAddress.address ||
        !shippingAddress.city ||
        !shippingAddress.postalCode ||
        !shippingAddress.country)
    ) {
      setErrorMessage("Please complete your delivery address")
      return
    }

    try {
      setLoading(true)
      setErrorMessage(null)
      const orderData = {
        orderItems: cartItems.map(item => ({
          productId: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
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
        console.error(error)
        setErrorMessage("Checkout failed")
  }finally {
    setLoading(false)
  }
}
  const handlePaymentSuccess = async(paypalData) => {
    console.log("Payment Successful", paypalData)
    try {
       const orderData = {
        orderItems: cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity
        })),

        deliveryMethod,

        shippingAddress:
          deliveryMethod === "delivery"
              ? shippingAddress
              : undefined,

        paymentMethod: "paypal",
        totalPrice,

         }
        const createdOrder = await orderService.create(
          orderData,
          currentUser.token
        )

      dispatch(addOrder(createdOrder))
      dispatch(clearCart())
      navigate("/order-confirmation")
      cartItems.paymentStatus= "paid"
      
    } catch (error) {
      setErrorMessage("Order creation failed")
      
    }
  }

  return (
    <div className="checkout-container">
       <OrderSummary />

      <div className="checkout-left">
        <h1>CHECKOUT</h1>
         {errorMessage && (
          <p className="error-message">{errorMessage}</p>
        )}

        <form onSubmit={handleCheckout}>

          <h3>Contact Details</h3>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="user@example.com"
              value={currentUser?.email || ""}
              readOnly
            />
          </div>

          <h3>Delivery Method</h3>

          <div className="form-group">
            <label>
              <input
                type="radio"
                value="pickup"
                checked={deliveryMethod === "pickup"}
                onChange={(e) => setDeliveryMethod(e.target.value)}
              />
              Pickup
            </label>

            <label>
              <input
                type="radio"
                value="delivery"
                checked={deliveryMethod === "delivery"}
                onChange={(e) => setDeliveryMethod(e.target.value)}
              />
              Delivery
            </label>
              </div>

              {/* Address: only for delivery */}
              {deliveryMethod === "delivery" && (
                <>
              <h3>Delivery Address</h3>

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
                    ...shippingAddress,
                    country: e.target.value
                  })

                }/>
          </div>
           </>
          )}

          {/* Payment Method */}
          <h3>Payment Method</h3>

          <div className="form-group">

            <label>
              <input
                type="radio"
                value="cash"
                checked={paymentMethod === "cash"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash
            </label>

            <label>
              <input
                type="radio"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Card at pickup/delivery
            </label>

          </div>

          {/* Normal order submission */}
          <button
            type="submit"
            className="checkout-btn"
            disabled={loading}
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
          <h3>Pay with Paypal</h3>
          <PayPalButton  amount={totalPrice} 
            onSuccess={handlePaymentSuccess} 
            onError= {(err)=> alert("Payment failed. Try again.")}/>

        </form>
      </div>
     

    </div>
  );
};

export default Checkout;