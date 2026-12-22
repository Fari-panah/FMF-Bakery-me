import axios from "axios";
//import { REACT_APP_API_URL } from "../src/apiConfig"

//const baseUrl = `${REACT_APP_API_URL}/api/admin`
const baseUrl = "/api/admin"

const getConfig = (token) => {
  return {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }}

const getAllUser = async (token) => {
    const response = await axios.get(`${baseUrl}/users`, getConfig(token))
    return response.data
}

const getUser = async (id, token) => {
    const response = await axios.get(`${baseUrl}/users/${id}`, getConfig(token))
    return response.data

}

const updateUser = async(updatedUser, id, token) => {
    const response = await axios.put(`${baseUrl}/users/${id}`, updatedUser, getConfig(token))
    return response.data

}
const removeUser = async(id, token )=> {
    const response = await axios.delete(`${baseUrl}/users/${id}`, getConfig(token))
    return response.data

}
const getAllProduct = async (token) => {
    const response = await axios.get(`${baseUrl}/products`, getConfig(token))
    return response.data
}
const updateProduct = async(updatedProduct,id, token) => {
    const response = await axios.put(`${baseUrl}/products/${id}`,
        updatedProduct, 
        getConfig(token))
    return response.data

}
const removeProduct = async(id, token)=> {
    const response = await axios.delete(`${baseUrl}/products/${id}`,
        getConfig(token))
    return response.data

}
const getAllOrder = async (token) => {
    const response = await axios.get(`${baseUrl}/orders`, getConfig(token))
    return response.data
}
const updateOrder = async(updatedOrder, id, token) => {
    const response = await axios.put(`${baseUrl}/orders/${id}`,
        updatedOrder,
        getConfig(token))
    return response.data

}
const removeOrder = async(id, token)=> {
    const response = await axios.delete(`${baseUrl}/orders/${id}`, getConfig(token))
    return response.data

}

export default { getAllOrder, getAllProduct,
     getAllUser, removeOrder,
      removeProduct, removeUser, 
      updateOrder, updateProduct, 
      updateUser, getUser}
