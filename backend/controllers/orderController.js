const Order = require("../models/orderModel")

//get logged-in user orders
const getOrders = async(req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id}).sort({createdAt: -1})
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({message: "failed to find order"})
    }
}
//get order
const getOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate("user", "email")
        if(!order){
            return res.status(404).json({message: "order not found"})
        }
        //return the full order details
        res.json(order)
    } catch (error) {
        console.log(error)
        
    }

}

const createOrder = async(req, res) => {
    try {
        const order = new Order({
            user: req.user.id,
            orderItems: req.body.orderItems,
            shippingAddress: req.body.shippingAddress,
            paymentMethod: req.body.paymentMethod,
            deliveryMethod: req.body.deliveryMethod,
            totalPrice: req.body.totalPrice,

        })
        const savedOrder = await order.save()
        res.status(201).json(savedOrder)
    } catch (error) {
        res.status(500).json({
        message: "Failed to create order",
    })
        
    }
}
module.exports = {
    getOrder,
    getOrders,
    createOrder
}