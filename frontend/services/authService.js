import axios from "axios"
import { REACT_APP_API_URL } from "../src/apiConfig"

const login = async (credentials) => {
    const response = 
    await axios.post(`${REACT_APP_API_URL}/api/login`, credentials)
    return response.data
}

const register = async (newUser) => {
    const response = await axios.post(`${REACT_APP_API_URL}/api/users`, newUser)
    return response.data

}

export default { login, register }