import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home.jsx";
import ProductList from "../pages/ProductList.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import Cart from "../pages/Cart.jsx";
import Checkout from "../pages/Checkout.jsx";
import OrderSuccess from "../pages/OrderSuccess.jsx";
import Account from "../pages/Account.jsx";
import Wishlist from "../pages/Wishlist.jsx";
import Login from "../pages/Login.jsx";
import Register from "../pages/Register.jsx";
import About from "../pages/About.jsx";
import Contact from "../pages/Contact.jsx";
import FAQ from "../pages/FAQ.jsx";
import Terms from "../pages/Terms.jsx";
import Privacy from "../pages/Privacy.jsx";
import Refund from "../pages/Refund.jsx";
import Shipping from "../pages/Shipping.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import { ProtectedRoute, AdminRoute } from "./guards.jsx";

const AppRouter = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<ProductList />} />
    <Route path="/products/:slug" element={<ProductDetails />} />
    <Route path="/cart" element={<Cart />} />
    <Route
      path="/checkout"
      element={
        <ProtectedRoute>
          <Checkout />
        </ProtectedRoute>
      }
    />
    <Route
      path="/order-success/:id"
      element={
        <ProtectedRoute>
          <OrderSuccess />
        </ProtectedRoute>
      }
    />
    <Route
      path="/account"
      element={
        <ProtectedRoute>
          <Account />
        </ProtectedRoute>
      }
    />
    <Route
      path="/wishlist"
      element={
        <ProtectedRoute>
          <Wishlist />
        </ProtectedRoute>
      }
    />
    <Route
      path="/admin"
      element={
        <AdminRoute>
          <AdminDashboard />
        </AdminRoute>
      }
    />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/faq" element={<FAQ />} />
    <Route path="/terms" element={<Terms />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/refund" element={<Refund />} />
    <Route path="/shipping" element={<Shipping />} />
  </Routes>
);

export default AppRouter;
