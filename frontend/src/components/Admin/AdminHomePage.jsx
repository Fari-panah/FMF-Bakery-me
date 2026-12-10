import { useEffect } from "react"
import "./AdminHomePage.css"
import "./AdminSidebar.jsx"
import { selectCurrentUser } from "../../redux/slices/authSlice"
import { selectUsers, selectOrders, selectProducts,
        setUsers, selectTotalUsers,
        setProducts, selectTotalOrders,
        setOrders, selectTotalRevenue, selectTotalProducts
} from "../../redux/slices/adminSlice"
import { useSelector, useDispatch } from "react-redux"
import adminService from "../../../services/adminService"
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

const AdminHomePage = () => {
    const dispatch = useDispatch()
    const users = useSelector(selectUsers)
    const products = useSelector(selectProducts)
    const orders = useSelector(selectOrders)
    const currentUser = useSelector(selectCurrentUser)
    const totalRevenue = useSelector(selectTotalRevenue)
    const totalUsers = useSelector(selectTotalUsers)
    const totalProducts = useSelector(selectTotalProducts)
    const totalOrders = useSelector(selectTotalOrders)

    useEffect (() => {
        const fetchDashboardData = async () => {
            try {
                const token = currentUser.token

                const usersData = await adminService.getAllUser(token)
                const productsData = await adminService.getAllProduct(token)
                const ordersData = await adminService.getAllOrder(token)
                   
                dispatch(setUsers(usersData))
                dispatch(setOrders(ordersData))
                dispatch(setProducts(productsData))
            } catch (error) {
                console.error(error)
                
            }
        }
            if (currentUser?.role === "admin") {
                fetchDashboardData()
            }
    }, [dispatch, currentUser])

    const chartData = [
    {
      name: "Users",
      value: totalUsers,
    },
    {
      name: "Products",
      value: totalProducts,
    },
    {
      name: "Orders",
      value: totalOrders,
    },
  ]

  const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F97316",
];



  return (
    
  <div className="admin-home">
    <h1 className="dashboard-title">Admin Dashboard</h1>

    <div className="dashboard-cards">

      <div className="dashboard-card users-card">
        <h3>Total Users</h3>
        <p>{totalUsers}</p>
      </div>

      <div className="dashboard-card products-card">
        <h3>Total Products</h3>
        <p>{totalProducts}</p>
      </div>

      <div className="dashboard-card orders-card">
        <h3>Total Orders</h3>
        <p>{totalOrders}</p>
      </div>

      <div className="dashboard-card revenue-card">
        <h3>Total Revenue</h3>
        <p>€{totalRevenue.toFixed(2)}</p>
      </div>

    </div>

    <div className="chart-section">
    <h2>Overview</h2>

    <ResponsiveContainer width="100%" height={350}>
        <PieChart>
        <Pie
            data={chartData}
            dataKey="value"
            innerRadius={80}
            outerRadius={120}
            label
        >
            {chartData.map((entry, index) => (
            <Cell
                key={index}
                fill={COLORS[index]}
            />
            ))}
        </Pie>

        <Tooltip />
        <Legend />
        </PieChart>
    </ResponsiveContainer>
</div>
    <div className="recent-orders">
  <h2>Recent Orders</h2>

  <table>
    <thead>
      <tr>
        <th>Order ID</th>
        <th>User</th>
        <th>Total</th>
        <th>Status</th>
      </tr>
    </thead>

    <tbody>
      {orders.slice(0, 5).map((order) => (
        <tr key={order._id}>
          <td>{order.id}</td>
          <td>{order.user?.name}</td>
          <td>€{order.totalPrice}</td>
          <td>{order.status}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

    
  </div>
)
}

export default AdminHomePage
