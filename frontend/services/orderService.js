import axios from "axios"
//import { REACT_APP_API_URL } from "../src/apiConfig"
//const baseUrl = `${REACT_APP_API_URL}/api/orders`
const baseUrl = '/api/orders'
const getConfig = (token) => ({
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

const getAll = async (token) => {
     const response = await axios.get(baseUrl, getConfig(token))
    return response.data

}
//fetch user orders
const getMyOrders = async (token)=> {
    const response = await axios.get(`${baseUrl}/my-orders`, getConfig(token))
    return response.data

}
//fetch orders details by id
const getOrderDetails = async (orderId, token) => {
    const response = await axios.get(`${baseUrl}/${orderId}`, getConfig(token))
    return response.data
}

const create = async(orderData,token) => {
  const response = await axios.post(baseUrl, orderData, getConfig(token))
    return response.data

}

export default {
  getAll,
  getMyOrders,
  getOrderDetails,
  create,
}