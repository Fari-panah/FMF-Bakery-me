import { useState, useEffect } from "react"
import adminService from "../../../services/adminService"
import { useNavigate } from "react-router-dom"
import {
    setUsers,
    deleteUser,
    selectUsers,
    } from "../../redux/slices/adminSlice"
import {selectCurrentUser} from "../../redux/slices/authSlice"
import {useDispatch, useSelector } from "react-redux"
import "./UserManagement.css"

const UserManagment = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const users = useSelector(selectUsers)
    const currentUser = useSelector(selectCurrentUser)
   
    const [errorMessage, setErrorMessage] = useState(null)
    const [loading, setLoading] = useState(false)

    const token = currentUser?.token
    const isAdmin = currentUser?.role === "admin"

    //fetch users from backend
    useEffect (() => {
        const fetchUsers = async () => {
            try {
            if (isAdmin && token){
                setLoading(true)
                const fetchedUsers = await adminService.getAllUser(token)
                dispatch(setUsers(fetchedUsers))
            }else{
                setLoading(false)
                setErrorMessage("Validation error!")
            }
           
            } catch (error) {
            setErrorMessage("Failed to fetch users")
            
        }finally{
            setLoading(false)
        }}
         fetchUsers() 
        
    }, [isAdmin, token, dispatch])

    const handleDeleteUser = async(user) => {
        if(!isAdmin || !token){
            return
        }
        if(!window.confirm(`Are you sure you want to delete ${user.name}?`)){
            return

        }
        try {
            await adminService.removeUser(user.id, token)
            dispatch(deleteUser(user.id))
            
            
        } catch (error) {
            setErrorMessage("Failed to delete user")
            
        }
        
    }

  return (
    <div className="user-management">
        <h1>User Management</h1>
        {errorMessage && (
            <p className="user-error">{errorMessage}</p>
        )}
        <div className="user-table-wrapper">

        <table className="user-table">
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Joined Date</th>
                    <th>Last Active</th>
                    <th>Actions:delete, view orders</th>
                </tr>
            </thead>
            <tbody>
                {loading ? (
                            <tr>
                                <td colSpan={7} className="empty-state">
                                    Loading users...
                                </td>
                            </tr>
                ): users.length === 0 ? (
                    <tr>
                        <td colSpan={7} className="empty-state">
                                    No users found.
                                </td>
                    </tr>
                ): (
                    users.map(user => (
                        <tr key={user.id}>
                            <td>
                                {user.name}
                            </td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                            <td>{user.address}</td>
                            <td>
                                {user.createdAt
                                    ? new Date(user.createdAt)
                                        .toLocaleDateString("en-GB")
                                    : "N/A"
                                }
                                 <div className="user-actions">

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            handleDeleteUser(user)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))
                )}

            </tbody>
        </table>
        </div>
    </div>
    
        
      
    
  )
}

export default UserManagment
