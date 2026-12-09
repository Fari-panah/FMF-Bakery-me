const express = require("express")
const { createStripePayment } = require("../controllers/stripeController")
const protect = require("../middleware/authMiddleware")

const router = express.Router()

router.post("/create-payment-intent", protect, createStripePayment)

module.exports = router