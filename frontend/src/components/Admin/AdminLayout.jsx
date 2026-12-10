import { useState } from 'react'
import { Outlet } from "react-router-dom"
import AdminSidebar from "./AdminSidebar"
import "./AdminLayout.css"

const AdminLayout = () => {
    const [sidebar, setSidebar] = useState(false)

    const toggleSidebar = () => {
        setSidebar(!sidebar)
    }
  return (
    <div className="admin-layout">
       <AdminSidebar
                sidebar={sidebar}
                toggleSidebar={toggleSidebar}
            />
        <main className="admin-content">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
