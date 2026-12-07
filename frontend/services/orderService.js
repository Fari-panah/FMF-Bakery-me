import axios from "axios"
import { REACT_APP_API_URL } from "../src/apiConfig"

const baseUrl = `${REACT_APP_API_URL}/api/orders`

const getConfig = (token) => ({
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

const getAll = async () => {
     const response = await axios.get(baseUrl)
    return response.data

}
//fetch user orders
const get = async (id)=> {
    const response = await axios.get(`baseUrl/my-orders/${id}`)
    return response.data

}
//fetch orders details by id
const getOrderDetails = async (orderId) => {
    const response = await axios.get(`baseUrl/${orderId}`)
    return response.data
}

const create = async(orderData,token) => {
  const response = await axios.post(baseUrl, orderData, getConfig(token))
    return response.data

}

export default {
  getAll,
  get,
  getOrderDetails,
  create,
}