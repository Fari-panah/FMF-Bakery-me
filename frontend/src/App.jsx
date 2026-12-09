import { BrowserRouter, Routes, Route } from "react-router-dom";
import Profile from "./pages/Profile"
import SignUp from "./pages/SignUp"
import LogIn from "./pages/LogIn"
import ItemInfo from "./components/Common/ItemInfo";
import MyOrders from "./pages/MyOrders";
import AdminLayout from "./components/Admin/AdminLayout";
import Checkout from "./pages/Checkout"
import AdminHomePage from "./components/Admin/AdminHomePage";
import UserManagment from "./components/Admin/UserManagement";
import ProductManagement from "./components/Admin/ProductManagement";
import EditProduct from "./components/Admin/EditProduct";
import OrderManagement from "./components/Admin/OrderManagement";
import OrderConfirmation from "./pages/OrderConfirmation";
import { Provider } from "react-redux";
import store from "./redux/store"
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Provider store={store}>
    <BrowserRouter>
    <Routes>
      
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />}/>
        <Route path="/login" element={<LogIn />} />
        <Route path="/profile" element={<Profile />}/>
        <Route path="/checkout" element={<Checkout />}/>
        <Route path="/product/:id" element={<ItemInfo />}/>
        <Route path="order-confirmation" element={<OrderConfirmation />} />
        <Route path="/my-orders" element={<MyOrders />}/>

      {/*Admin layout */}
      {/*route protection */}
      <Route path="/admin" element={
          currentUser?.role === "admin"
          ? <AdminLayout />
          : <Navigate to="/" />
          }/>
      <Route index element={<AdminHomePage />}/>
      <Route path="users" element={<UserManagment/>}/>
      <Route path="products" element={<ProductManagement/>}/>
      <Route path="products/:id/edit" element={<EditProduct/>}/>
      <Route path="orders" element={<OrderManagement/>}/>


      </Route>
      
      
    </Routes>
  </BrowserRouter>
  </Provider>
  )
}

export default App