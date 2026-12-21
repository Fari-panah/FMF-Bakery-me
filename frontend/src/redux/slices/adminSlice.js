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
        },
        deleteProduct: (state, action) => {
            state.products = state.products.filter(
                product => product.id !== action.payload
            )
        },
        updateProduct: (state, action) => {
            state.products = state.products.map(
                product => product.id === action.payload.id
                ? action.payload
                : product
            )
        },
        setProducts: (state, action) => {
            state.products = action.payload
        },
        setOrders: (state, action) => {
            state.orders = action.payload
        },

        updateOrder: (state, action) => {
            const updatedOrder = action.payload

            state.orders = state.orders.map(order =>
                order.id === updatedOrder.id
                ? updatedOrder
                : order
            )
            },


    }
})

export const {
    setUsers,
    setSelectedUser,
    deleteUser,
    deleteProduct,
    updateProduct,
    updateUser,
    setProducts,
    setOrders,
    updateOrder
} = adminSlice.actions

export default adminSlice.reducer

export const selectUsers = (state) => state.admin.users
export const selectProducts = (state) => state.admin.products
export const selectOrders = (state) => state.admin.orders
export const selectTotalRevenue = (state) =>
  state.admin.orders.reduce(
    (sum, order) => sum + order.totalPrice, 0)
export const selectTotalUsers = (state) =>
  state.admin.users.length

export const selectTotalProducts = (state) =>
  state.admin.products.length

export const selectTotalOrders = (state) =>
  state.admin.orders.length

//export const selectSelectedUser = (state) => state.admin.selectedUser