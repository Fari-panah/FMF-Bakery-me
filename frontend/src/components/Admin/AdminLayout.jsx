import { useState } from 'react'
import { Outlet } from "react-router-dom"
import AdminSidebar from "./AdminSidebar"

const AdminLayout = () => {
    const [sidebar, setSidebar] = useState(false)

    const toggleSidebar = () => {
        setSidebar(!sidebar)
    }
  return (
    <div>
       <AdminSidebar
                sidebar={sidebar}
                toggleSidebar={toggleSidebar}
            />
       <Outlet />
      
    </div>
  )
}

export default AdminLayout
