import { createSlice } from "@reduxjs/toolkit"

const orderSlice = createSlice({
    name: "orders",

    initialState: {
        orders: [], //Logged-in customer's orders
        totalOrders: 0,
        orderDetails: null
    },

    reducers: {
        setOrders: (state, action) => {
            state.orders = action.payload;
        },

        addOrder: (state, action) => {
            state.orders.push(action.payload);
        },

        setOrderDetails: (state, action) => {
            state.orderDetails = action.payload;
        }

            }
        })


export const {
  setOrders,
  addOrder,
  setOrderDetails
} = orderSlice.actions
export default orderSlice.reducer