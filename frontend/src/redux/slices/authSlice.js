import { createSlice } from "@reduxjs/toolkit"

//retrieve user info and token from localStorage if available
const userFromStorage = localStorage.getItem("user") 
     ? JSON.parse(localStorage.getItem("user"))
     : null


const initialState = {
    user: userFromStorage,
    
}

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload
    },
    logOut: (state) => {
      state.user = null
    }
  }
  }),
  export const { setCredentials, logOut } = authSlice.actions

export default authSlice.reducer

// Selector to get logged-in user
export const selectCurrentUser = (state) => state.auth.user





