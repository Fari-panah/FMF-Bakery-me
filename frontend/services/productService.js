import axios from "axios"
//import { REACT_APP_API_URL } from "../src/apiConfig"
//const baseUrl = `${REACT_APP_API_URL}/api/products`
const baseUrl = '/api/products'

const getConfig = (token) => ({
    headers: {
      Authorization: `Bearer ${token}`
    }
  })

const create = async (newProduct, token) => {
    const response = await axios.post(baseUrl, newProduct, getConfig(token))
    return response.data
}

const getAll = async () => {
    const response = await axios.get(baseUrl)
    return response.data
}
const get = async (id) => {
    const response = await axios.get(`${baseUrl}/${id}`)
    return response.data
}
const update = async (updatedProduct, id, token) => {
    const response = await axios.put(`${baseUrl}/${id}`, updatedProduct,  getConfig(token))
    return response.data
}
const remove = async (id, token) => {
    const response = await axios.delete(`${baseUrl}/${id}`, getConfig(token))
    return response.data
}

export default { create, getAll, 
                get, update, remove }
    