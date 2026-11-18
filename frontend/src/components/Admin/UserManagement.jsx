import { useState, useEffect } from "react"
import "./UserManagement.css"
const UserManagment = () => {
    const [users, setUsers] = useState([])
    const [editingUser, setEditingUser] = useState(null)
    const  [errorMessage, setErrorMessage] = useState(null)

    const handleDeleteUser = (id) => {
        if(window.confirm(`Are you sure you want to ${user.name}`))
    }

  return (
    <div>
        <button>Add User</button>
        <table>
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Joined Date</th>
                    <th>Last Active</th>
                    <th>Actions¢</th>
                </tr>
            </thead>
        </table>
    </div>
    
        
      
    
  )
}

export default UserManagment
