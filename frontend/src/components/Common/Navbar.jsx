import logo from '../../assets/Images/bakerylogo.png'
import { useSelector } from "react-redux"
import { HashLink } from "react-router-hash-link";
import { selectTotalQuantity } from "../../redux/slices/cartSlice"
import { selectCurrentUser } from "../../redux/slices/authSlice"
import { useState } from "react";
import { Link } from "react-router-dom"
import Cart from "./Cart"
import "./Navbar.css"

const Navbar = () => {
    const [showCart, setShowCart] = useState(false)
    const [navDrawer, setNavDrawer] = useState(false)

    const totalQuantity = useSelector(selectTotalQuantity)
    const currentUser = useSelector(selectCurrentUser)


    const toggleCart = () => {
    setShowCart(!showCart)
    }

    const toggleNavDrawer = ()=> {
        setNavDrawer(!navDrawer)

    }

    return(
        <header className='navbar'>
            <div className='logo'>
                <img src={logo} alt="Bakery Logo" />
            </div>
            <nav>
                <ul className={`nav-links ${navDrawer ? "active" : ""}`}>
                    <li><Link to="/" >Home</Link></li>
                    <li><HashLink smooth to="/#menu">Products</HashLink></li>
                    <li><Link to="/" >Contact</Link></li>
                    <li><Link to="/find-store" >Find Store</Link></li>
                </ul>
            </nav>
              {/* Icons Section */}
              <div className="icons">
                {currentUser?.role === "admin" && (
                    <Link to="/admin">Admin</Link>
                )}
                    <i className="fas fa-search" name="Search"></i>
                    <div className="cart-icon" onClick={toggleCart}>
                    <i className="fas fa-shopping-cart" name="Cart"></i>


                    {totalQuantity > 0 && (
                        <span className="cart-count">
                            {totalQuantity}
                        </span>
                        )}
                        </div>
                    {showCart && (
                        <Cart
                            showCart={showCart}
                            toggleCart={toggleCart}
                        />
                        )}
                    <Link to="/signup"><i className="fas fa-user" name="User"></i></Link>
                </div>
                {/*Mobile Navigation */}
                <div>
                    <button className="hamburger"
                        onClick={toggleNavDrawer}
                    >
                    <i className="fas fa-bars"></i>
                    </button>
                   
                </div>


        </header>
    )
}
export default Navbar
