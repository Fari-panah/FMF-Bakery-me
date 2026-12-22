import "./OrderManagement.css"
import { useState, useEffect } from "react"
import adminService from "../../../services/adminService"
import { useSelector, useDispatch} from "react-redux"
import { selectCurrentUser } from "../../redux/slices/authSlice"
import { setOrders, selectOrders, updateOrder} from "../../redux/slices/adminSlice"
import { useNavigate } from "react-router-dom"


const OrderManagement = () => {
  const [errorMessage, setErrorMessage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [updatingId, setUpdatingId] = useState(null)
  const orders = useSelector(selectOrders)
  const currentUser = useSelector(selectCurrentUser)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const token = currentUser?.token
  const isAdmin = currentUser?.role === "admin"
  // fetch orders from backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
         if (isAdmin && token){
                  setLoading(true)
                  const orders = await adminService.getAllOrder(token)
                  dispatch(setOrders(orders))
                }else{
                      setLoading(false)
                      setErrorMessage("Validation error!")
                    }
              } catch (error) {
                setErrorMessage("Failed to fetch orders")
                
              }finally{
                    setLoading(false)
                }}
                fetchOrders()
        
          }, [isAdmin, token, dispatch])
      
   
  // PUT: Update order status
  const updateOrderStatus = async (orderId, newStatus) => {
    if (!isAdmin || !token) {
    setErrorMessage("You are not authorized.")
    return
  }
    try {
      setUpdatingId(orderId)
       setErrorMessage(null)

     const updatedOrder = await adminService.updateOrder(
      { status: newStatus },
      orderId,
      token
    )

    dispatch(updateOrder(updatedOrder))

  } catch (error) {
    setErrorMessage("Failed to update order status.")
  } finally {
    setUpdatingId(null)
  }}

  // Display price in euros
  const formatPrice = (price) => {
    return `€${Number(price).toFixed(2)}`;
  }

  return (
    <div className="order-management">
      <h1>Order Management</h1>

      {errorMessage && (
        <p className="order-error" role="alert">
          {errorMessage}
        </p>
      )}

      <div className="order-table-wrapper">
        <table className="order-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>CUSTOMER</th>
              <th>TOTAL PRICE</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="5" className="order-empty">
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="5" className="order-empty">
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const orderId = order.id 
                const isUpdating = updatingId === orderId

                return (
                  <tr key={orderId}>
                    <td className="order-id">
                      #{orderId}
                    </td>

                    <td>
                      {order.user?.name ||
                        order.customer?.name ||
                        "Unknown Customer"}
                    </td>

                    <td>
                      {formatPrice(order.totalPrice)}
                    </td>

                    <td>
                      <select
                        className="order-status-select"
                        value={order.status}
                        onChange={(event) =>
                          updateOrderStatus(
                            orderId,
                            event.target.value
                          )
                        }
                        disabled={isUpdating}
                      >
                        <option value="Pending">
                          Pending
                        </option>
                        <option value="Processing">
                          Processing
                        </option>
                        <option value="Shipped">
                          Shipped
                        </option>
                        <option value="Delivered">
                          Delivered
                        </option>
                        <option value="Cancelled">
                          Cancelled
                        </option>
                      </select>
                    </td>

                    <td>
                      <button
                        className="mark-delivered-btn"
                        onClick={() =>
                          updateOrderStatus(
                            orderId,
                            "Delivered"
                          )}>
                            Mark as Delivered
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )}


export default OrderManagement