import axios from "axios"

const login = async (credentials) => {
    const response = 
    await axios.post("/api/login", credentials)
    return response.data
}

const register = async (newUser) => {
    const response = await axios.post("/api/users", newUser)
    return response.data

}

export default { login, register }