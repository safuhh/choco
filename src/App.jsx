import { Route, Routes } from "react-router-dom";
import Login from "./component/Register";
import Register from "./component/Logins";
import Home from "./component/Home";
import Productfetch from "./component/Productfetch";
import Singlepro from "./component/Singlepro";
import CartList from "./component/Cart";
import Payment from "./component/Payment";
import Chocovera from "./component/Chocovera";
import Wishlist from "./component/Wishlist";
import AllProducts from "./component/Products";
import Profile from "./component/Profile";
import Dashboard from "./admin/Dashboard";
import ViewAllUsers from "./admin/ViewAllUsers";
import ProductManager from "./admin/ProductManager";
import OrderStatistics from "./admin/OrderStatistics";
import Produ from "./admin/produ";
import UserOrders from "./component/UserOrders";
import Sidebar from "./admin/Sidebar";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function App() {
  return (
    <div className="app-background">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Register />} />
        <Route path="/register" element={<Login />} />
        <Route path="/allproductes" element={<Productfetch />} />
        <Route path="/product/:id" element={<Singlepro />} />
        <Route path="/cart" element={<CartList />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/choco" element={<Chocovera />} />
        <Route path="/wish" element={<Wishlist />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/view" element={<ViewAllUsers />} />
        <Route path="/manage" element={<ProductManager />} />
        <Route path="/stati" element={<OrderStatistics />} />
        <Route path="/prod" element={<Produ />} />
        <Route path="/userorder" element={<UserOrders />} />
        <Route path="/side" element={<Sidebar />} />

      </Routes>
    </div>
  );
}
