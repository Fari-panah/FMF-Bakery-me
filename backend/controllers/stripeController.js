const Stripe = require("stripe")

const stripe = Stripe(process.env.STRIPE_SECRET_KEY)
if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("STRIPE_SECRET_KEY is missing from backend .env")
}

const createStripePayment = async (req, res) => {
  try {
    const { amount } = req.body

    if (!amount || amount <= 0) {
            return res.status(400).json({
                message: "Invalid payment amount"
            })
        }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "eur",
    })

    res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
        console.error("STRIPE PAYMENT ERROR:", error)
        res.status(500).json({
        message: error.message,
    })
  }
}

module.exports = { createStripePayment }