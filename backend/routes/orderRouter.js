const express = require("express")
const { getOrder, getOrders, createOrder} = require("../controllers/orderController")
const protect = require("../middleware/authMiddleware")
const router = express.Router()

router.get("/my-orders",protect, getOrders )
router.get("/:id", protect, getOrder)
router.post("/", protect, createOrder)



module.exports = router