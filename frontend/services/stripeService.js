import axios from "axios"
//import { REACT_APP_API_URL } from "../src/apiConfig"
//const baseUrl = `${REACT_APP_API_URL}/api/stripe`
const baseUrl = '/api/stripe'
const getConfig = (token) => ({
    headers: {
        Authorization: `Bearer ${token}`
    }
})

const createPaymentIntent = async (amount, token) => {
    const response = await axios.post(
        `${baseUrl}/create-payment-intent`,
        { amount },
        getConfig(token)
    )

    return response.data
}

export default { createPaymentIntent }