const Order = require("../models/orderModel")


//get logged-in user orders
const getOrders = async(req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id}).sort({createdAt: -1})
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({message: "failed to find order"})
    }
}
//get one order
const getOrder = async (req, res) => {
    
    try {
        const order = await Order.findById(req.params.id).populate("user", "email")
        if(!order){
            return res.status(404).json({message: "order not found"})
        }
        // Only the order owner or admin can view it
        const isOwner =
        order.user._id.toString() === req.user.id

        const isAdmin = req.user.role === "admin"

        if (!isOwner && !isAdmin) {
        return res.status(403).json({
            message: "You are not allowed to view this order"
        })
        }
        //return the full order details
        res.status(200).json(order)

    } catch (error) {
        console.log(error)
         res.status(500).json({
        message: "Failed to find order"
         }) 
    }
}

const createOrder = async(req, res) => {
    const {
  orderItems,
  shippingAddress,
  paymentMethod,
  deliveryMethod,
  totalPrice,
} = req.body
    console.log("USER:", req.user)
    console.log("BODY:", req.body)
    try {
        const order = new Order({
            user: req.user.id,
            orderItems: req.body.orderItems,
            shippingAddress: req.body.shippingAddress,
            paymentMethod: req.body.paymentMethod,
            deliveryMethod: req.body.deliveryMethod,
            totalPrice: req.body.totalPrice,

        })
         // Validate order items
        if (!orderItems || orderItems.length === 0) {
        return res.status(400).json({
            message: "Your order is empty"
        })}

         if (!["pickup", "delivery"].includes(deliveryMethod)) {
        return res.status(400).json({
            message: "Invalid delivery method"
        })
        }

        if (!["cash", "card", "paypal"].includes(paymentMethod)) {
        return res.status(400).json({
            message: "Invalid payment method"
        })
        }

        // Delivery address is required only for delivery
        if (
        deliveryMethod === "delivery" &&
        (!shippingAddress?.address ||
            !shippingAddress?.city ||
            !shippingAddress?.postalCode ||
            !shippingAddress?.country)
        ) {
        return res.status(400).json({
            message: "Please provide a complete delivery address"
        })
        }
        const savedOrder = await order.save()
        res.status(201).json(savedOrder)
    } catch (error) {
        res.status(500).json({
       // message: "Failed to create order",
       message: error.message,
    })
        
    }
}
module.exports = {
    getOrder,
    getOrders,
    createOrder
}