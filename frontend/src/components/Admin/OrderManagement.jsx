import "./OrderManagement"
import { useState } from "react"
const API_URL = "/api/orders";

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // GET all orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // PUT: Update order status
  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));

        throw new Error(
          data.message || "Failed to update order status"
        );
      }

      // Update the table without reloading the page
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          (order.id || order._id) === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  // Display price in euros
  const formatPrice = (price) => {
    return `€${Number(price).toFixed(2)}`;
  };

  return (
    <div className="order-management">
      <h1>Order Management</h1>

      {error && (
        <p className="order-error" role="alert">
          {error}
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
                const orderId = order.id || order._id;
                const isUpdating = updatingId === orderId;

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
                          )
                        }
                        disabled={
                          isUpdating ||
                          order.status === "Delivered"
                        }
                      >
                        {isUpdating
                          ? "Updating..."
                          : order.status === "Delivered"
                            ? "Delivered"
                            : "Mark as Delivered"}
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
  );
};

export default OrderManagement;