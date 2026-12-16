import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import authService from "../../services/authService";
import { useDispatch } from "react-redux"
import { setCredentials } from "../redux/slices/authSlice"
import "./LogIn.css"
import loginImage from "../assets/Images/bg-login.jpg"
import logo from '../assets/Images/bakerylogo.png'

const Login = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("")

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      //sent login request to backend
      const user = await authService.login({
        email,
        password
      })
      //save user in localStorage
      localStorage.setItem("user", JSON.stringify(user));
      //save user in Redux
      dispatch(setCredentials(user))
      //clear inputs
      setEmail("")
      setPassword("")
      navigate("/")
      
    } catch (error) {
      setError("Login failed")
    }
  }
  return (
    
   <div className="login-page">
     
      {error && <p className="error-message">{error}</p>}
      <div className="login-image">
        <img src={loginImage} alt="Bakery" />
      </div>

    <div className="login-container">
       <h2>Welcome Back!</h2>
      <p className="login-subtitle">
        Sign in to continue shopping for your favorite bakery treats.
      </p>
          <img
        src={logo}
        alt="Bakery Logo"
        className="login-logo"
      />

        <form onSubmit={handleFormSubmit}>
          <label>Email:</label>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <label>Password:</label>
          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <button type="submit">Login</button>
        </form>
        <p>
          No account? <Link to="/signup" className="signup-link">Sign Up</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
