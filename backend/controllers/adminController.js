const Product = require("../models/productModel.js");
const User = require("../models/userModel.js")
const Order = require("../models/orderModel.js")

//get users, only admin 
const getUsers = async(req, res) => {
    try {
        const users = await User.find({})
        res.status(200).json(users);
        
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve users" })
        
    }
}
const updateUser = async (req, res) => {
    const { name, email, phone, address } = req.body
    try {
        const user = await User.findById(req.params.id)
        if (!user){
            return res.status(404).json({message: "User not found."})
        }

        user.name = name || user.name;
        user.email = email || user.email;
        user.phone = phone || user.phone;
        user.address = address || user.address;

        const updatedUser = await user.save()
        res.status(200).json(updatedUser)

    } catch (error) {
        res.status(500).json({
            message: error.message})
    }
   
}
const deleteUser = async (req,res) =>{
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user){
            return res.status(404).json({message: "User not found."})
        }
        res.status(200).json({
            message: "User deleted successfully."
        })
        
    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
}
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
        if (!user){
            return res.status(404).json({message: "User not found."})
        }
        res.status(200).json(user)
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
        
    }
}
//GET  /api/admin/products get all products just admin:
const getAllProduct = async (req, res) => {
    try {
        const products = await Product.find({})
        if(!products){
            return res.status(404).json({message: "not found product"})
        }
         res.status(200).json(products)
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }

}
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id)
        if (!product){
            return res.status(404).json({message: "Product not found."})
        }
        res.status(200).json({
            message: "Product deleted successfully."
        })
        
    } catch (error) {
         res.status(500).json({
            message: error.message
        })
    }
}

const updateProduct = async(req, res) => {
    const { name, price, description, category, image } = req.body
    try {
        const product = await Product.findById(req.params.id)
        if (!product){
            return res.status(404).json({message: "Product not found."})
        }

        product.name = name || product.name
        product.price = price || product.price
        product.category = category || product.category 
        product.description = description || product.description
        product.image = image || product.image

        const updatedProduct = await product.save()
        res.status(200).json( updatedProduct)

    } catch (error) {
        res.status(500).json({
            message: error.message})
    }

}
const createProduct = async (req, res) => {
    try {
        const {name, price, image, category,description} = req.body
        const newProduct = new Product({
            name,
            price,
            category,
            description,
            image
        })
        const savedProduct = await newProduct.save()
        res.status(201).json(savedProduct)
        
    } catch (error) {
        res.status(400).json({ message:"Failed to create product", error: error.message })
        
    }
}

const getAllOrder = async (req, res) => {
    try {
        const orders = await Order.find({}).populate("user")
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}
const updateOrder = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
        if(!order) {
            return res.status(404).json({message: "Not found order."})
        }
        order.status = req.body.status || order.status
        order.isDelivered = 
            req.body.status == "Delivered" ? true : order.isDelivered
        order.deliveredAt = 
            req.body.status === "Delivered"? Date.now() : order.deliveredAt
        const updatedOrder = await order.save()
        res.json(updatedOrder)
        
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}
const deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id)
        if (order){
            res.json({message: "Order removed."})
        }else{
            res.status(404).json({message: "Order not found"})
        }
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}





module.exports = { getUsers, updateUser, 
    deleteUser, getUserById, 
    getAllProduct, deleteProduct,
     updateProduct, getAllOrder,
     updateOrder, deleteOrder,
     createProduct
     }