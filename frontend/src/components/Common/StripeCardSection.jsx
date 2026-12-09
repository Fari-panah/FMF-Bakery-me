//Elements connects React component to the PaymentIntent
//PaymentElement displays Stripe's secure card form
import { Elements, PaymentElement } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
//loadStripe use publishable key
const stripePromise = loadStripe(
    import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
)


const StripeCardSection = ({ clientSecret }) => {
  return (
         <Elements
            stripe={stripePromise}
            options={{ clientSecret }}
        >
            <div className="stripe-card-section">
                <h3>Card information</h3>
                <PaymentElement />
            </div>
        </Elements>
  )
}

export default StripeCardSection
