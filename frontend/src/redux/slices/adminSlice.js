import { createSlice } from "@reduxjs/toolkit"

const adminSlice = createSlice({
    name: "admin",

    initialState: {
        users: [],
        products:[],
        orders:[],
        selectedUser: null
    },

    reducers: {
        setUsers: (state, action) => {
            state.users = action.payload
    },
        setSelectedUser: (state, action) => {
            state.selectedUser = action.payload
        },

        deleteUser: (state, action) => {
            state.users = state.users.filter(
            user => user.id !== action.payload)

            if (state.selectedUser?.id === action.payload) {
                state.selectedUser = null
            }

        },
        updateUser: (state, action) => {
            state.users = state.users.map(user => 
                user.id === action.payload.id
                ? action.payload
                : user)

            if (state.selectedUser?.id === action.payload.id) {
                state.selectedUser = action.payload
            }
        }

    }
})

export const {
    setUsers,
    setSelectedUser,
    deleteUser,
    updateUser,
} = adminSlice.actions

export default adminSlice.reducer

export const selectUsers = (state) => state.admin.users
//export const selectSelectedUser = (state) => state.admin.selectedUser