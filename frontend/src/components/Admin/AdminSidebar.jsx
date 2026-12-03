import { Link,NavLink,useNavigate } from "react-router-dom"
const AdminSidebar = () => {
    const navigate = useNavigate()

    const handleLogout = () => {
        navigate("/")

    }
  return (
    <div>
        <nav>
            <NavLink>
                
            </NavLink>
        </nav>

        <Link to="/admin/products">Manage Products</Link>
        <Link to="/admin/users">Manage Users</Link>
        <Link to="/admin/orders">Manage Orders</Link>
        <button onClick={handleLogout}>Logout</button>
      
    
        <div>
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
                    {Orders.length > 0 ? (
                        orders.map(order => (
                            <tr key={order._id}>
                                <td>{order.user.name}</td>
                                <td>{order.totalPrice}</td>
                                <td>{order.status}</td>
                            </tr>
                        ))

                    ): (<tr>
                        <td>No recent order found</td>
                    </tr>)}
                </tbody>
            </table>


        </div>
    </div>
  )
}

export default AdminSidebar
