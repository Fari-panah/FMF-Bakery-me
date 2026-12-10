import { createSlice } from "@reduxjs/toolkit"
import { setProducts } from "./productsSlice"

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
        },
        setProducts: (state, action) => {
            state.products = action.payload
        },
        setOrders: (state, action) => {
            state.orders = action.payload
        },


    }
})

export const {
    setUsers,
    setSelectedUser,
    deleteUser,
    updateUser,
    setProducts,
    setOrders,
} = adminSlice.actions

export default adminSlice.reducer

export const selectUsers = (state) => state.admin.users
export const selectProducts = (state) => state.admin.products
export const selectOrders = (state) => state.admin.orders
//export const selectSelectedUser = (state) => state.admin.selectedUser