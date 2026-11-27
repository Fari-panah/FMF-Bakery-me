import { useState, useEffect } from "react"
import adminService from "../../../services/adminService"
import adminSlice, { deleteUser, selectUsers } from "../../redux/slices/adminSlice"
import authSlice from "../../redux/slices/authSlice"
import {useDispatch, useSelector } from "react-redux"
import "./UserManagement.css"
const UserManagment = () => {
    const dispatch = useDispatch()
    const {users, user} = useSelector(selectUsers)
    //const [users, setUsers] = useState([])
   //const [editingUser, setEditingUser] = useState(null)
    const  [errorMessage, setErrorMessage] = useState(null)

    const handleDeleteUser = (id) => {
        try {
            if(window.confirm(`Are you sure you want to ${user.name}`)){
                useEffect(() => {
                    adminService.removeUser(user)
                    dispatch(deleteUser(user.id))

                })
            
        }
            
        } catch (error) {
            
        }
        
    }
    const handleEditUser = 

  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Joined Date</th>
                    <th>Last Active</th>
                    <th>Actions:edit, delete, view orders</th>
                </tr>
            </thead>
            <tbody>

            </tbody>
        </table>
    </div>
    
        
      
    
  )
}

export default UserManagment
