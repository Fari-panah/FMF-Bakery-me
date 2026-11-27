import { createSlice } from "@reduxjs/toolkit"

const orderSlice = createSlice({
    name: "orders",

    initialState: {
        orders: [], //Logged-in customer's orders
        totalOrders: 0,
        orderDetails: null
    },

    reducers: {

    }
})

export default orderSlice.reducer