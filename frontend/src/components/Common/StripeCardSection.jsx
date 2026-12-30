//Elements connects React component to the PaymentIntent
//PaymentElement displays Stripe's secure card form
//useStripe() gives access to Stripe.
//useElements() gives access to the payment form.
import { Elements, PaymentElement,useStripe,
  useElements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
//loadStripe use publishable key
const stripePromise = loadStripe(
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
)


const StripePaymentForm = ({ onPaymentSuccess }) => {
  const stripe = useStripe()
  const elements = useElements()

  const handlePayment = async () => {
    if (!stripe || !elements) {
      return
    }

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required"
    })

    if (error) {
      console.error("Stripe payment failed:", error.message)
      return
    }

    if (paymentIntent?.status === "succeeded") {
      await onPaymentSuccess(paymentIntent)
    }
  }

  return (
    <div className="stripe-card-section">
      <h3>Card information</h3>

      <PaymentElement />

      <button
        type="button"
        onClick={handlePayment}
        disabled={!stripe || !elements}
      >
        Pay with Card
      </button>
    </div>
  )
}

const StripeCardSection = ({ clientSecret, onPaymentSuccess }) => {
  return (
    <Elements
      stripe={stripePromise}
      options={{ clientSecret }}
    >
      <StripePaymentForm
        onPaymentSuccess={onPaymentSuccess}
      />
    </Elements>
  )
}

export default StripeCardSection