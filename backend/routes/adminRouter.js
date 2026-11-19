const express = require("express")
const router = express.Router()
const adminOnly = require("../middleware/adminMiddleware")
const protect = require("../middleware/authMiddleware")
const { getUsers, updateUser, deleteUser, getUserById, 
    getAllProduct, deleteProduct, updateProduct } = require("../controllers/adminController")


router.get("/users", protect, adminOnly, getUsers)
router.get("/users/:id", protect, adminOnly, getUserById)
router.put("/users/:id", protect, adminOnly, updateUser)
router.delete("/users/:id", protect, adminOnly, deleteUser)
router.get("/products", protect, adminOnly, getAllProduct)
router.delete("/products/:id", protect, adminOnly, deleteProduct)
router.put("/products/:id", protect, adminOnly, updateProduct)


module.exports = router