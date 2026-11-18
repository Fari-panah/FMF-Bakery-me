import { useState } from 'react'

const AdminLayout = () => {
    const [sidebar, setSidebar] = useState(false)

    const toggleSidebar = () => {
        setSidebar(!sidebar)
    }
  return (
    <div>
      
    </div>
  )
}

export default AdminLayout
