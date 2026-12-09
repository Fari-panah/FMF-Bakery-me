const express = require("express")
const router = express.Router()
const adminOnly = require("../middleware/adminMiddleware")
const protect = require("../middleware/authMiddleware")
const { getUsers, updateUser,
     deleteUser, getUserById, 
     getAllProduct, deleteProduct,
     updateProduct, getAllOrder, createProduct,
     updateOrder, deleteOrder } = require("../controllers/adminController")


router.get("/users", protect, adminOnly, getUsers)
router.get("/users/:id", protect, adminOnly, getUserById)
router.put("/users/:id", protect, adminOnly, updateUser)
router.delete("/users/:id", protect, adminOnly, deleteUser)
router.get("/products", protect, adminOnly, getAllProduct)
router.post("/products", protect, adminOnly, createProduct)
router.delete("/products/:id", protect, adminOnly, deleteProduct)
router.put("/products/:id", protect, adminOnly, updateProduct)
router.get("/orders", protect, adminOnly, getAllOrder)
router.put("/orders/:id", protect, adminOnly,updateOrder)
router.delete("/orders/:id", protect, adminOnly, deleteOrder)


module.exports = router