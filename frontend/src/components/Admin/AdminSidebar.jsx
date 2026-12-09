import { useDispatch } from "react-redux"
import { Link,NavLink,useNavigate } from "react-router-dom"
const AdminSidebar = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch

    const handleLogout = () => {
        dispatch(logout)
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
      
    </div>
  )
}

export default AdminSidebar
