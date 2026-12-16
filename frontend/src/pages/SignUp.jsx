import { useState } from "react"
import { useNavigate, Link} from "react-router-dom"
import authService from "../../services/authService"
import "./SignUP.css"
import { setCredentials } from "../redux/slices/authSlice"
import logo from '../assets/Images/bakerylogo.png'
import loginImage from "../assets/Images/bg-login.jpg"
function SignUp() {
    const navigate = useNavigate()
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("")


    const handleFormSubmit = async (e) => {
      e.preventDefault();
      try {
       await authService.register({
        name,
        email,
        address,
        phone,
        password,
        confirmPassword

      })
        navigate("/login")
      } catch (error) {
        setError("Registration failed.")
      }
      
     
      const json = await response.json();
      if (!response.ok) {
        console.log("Error:", json);
        return;
      }
      if (response.ok) {
        setName("");
        setEmail("");
        setAddress("");
        setPhone("");
        setPassword("");
        setConfirmPassword("");
        console.log("new user added:", json);
        navigate("/login");

  }}
  return (
    <div className="signup-page">
      {error && <p className="error-message">{error}</p>}
       <div className="signup-image">
      <img src={loginImage} alt="Bakery" />
    </div>
      <div className="signup-container">
            <div className="signup-form">
                        <img
                  src={logo}
                  alt="Bakery Logo"
                  className="signup-logo"
                />

                <h2>Create Account</h2>
                <form onSubmit={handleFormSubmit}>
                    <label>Full Name:</label>
                    <input 
                        type="text" 
                        className="input-field"
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                    />

                    <label>Phone Number:</label>
                    <input 
                        type="text" 
                        className="input-field"
                        value={phone} 
                        onChange={(e) => setPhone(e.target.value)} 
                    />

                    <label>Email:</label>
                    <input 
                        type="email" 
                        className="input-field"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                    />

                    <label>Password:</label>
                    <input 
                        type="password" 
                        className="input-field"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />

                    <label>Confirm Password:</label>
                    <input 
                        type="password" 
                        className="input-field"
                        value={confirmPassword} 
                        onChange={(e) => setConfirmPassword(e.target.value)} 
                    />

                    <button type="submit" className="submit-btn">Sign Up</button>
                </form>
                <p>Have an account? <Link to="/login" className="login-link">Login</Link></p>
            </div>
        </div>
    </div>
  )
}

export default SignUp