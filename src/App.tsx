import { Route, Routes } from "react-router";
import "./App.css";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DetailPage from "./pages/DetailPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import OtpPage from "./pages/OtpPage";
import Header from "./common/Header/Header";
import Footer from "./common/Footer/Footer";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminAddProductPage from "./pages/admin/product/AdminAddProductPage";
import AdminProductDetailPage from "./pages/admin/product/AdminProductDetailPage";
import OrdersPage from "./pages/OrdersPage";
import PrivateRoute from "./common/PrivateRoute/PrivateRoute";
import { ToastContainer } from "react-toastify";
import SettingPage from "./pages/SettingPage";
import AccountPage from "./components/AccountPage/AccountPage";
import AddressPage from "./components/AddressSection/AddressSection";
import RegisterPage from "./pages/RegisterPage";
import AuthRoute from "./common/AuthRoute/AuthRoute";
import BookmarkPage from "./pages/BookmarkPage";
import AdminUserPage from "./pages/admin/user/AdminUserPage";
import AdminProductPage from "./pages/admin/product/AdminProductPage";
import AdminOrderPage from "./pages/admin/order/AdminOrderPage";

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <>
        <ToastContainer position="bottom-right" />
        <Header />
        <Routes>
          {/* public route */}
          <Route path="/" element={<Home />} />
          <Route path="/product/:categoryParams" element={<ProductPage />} />
          <Route path="/product/detail/:id" element={<DetailPage />} />
          <Route path="/product/cart" element={<CartPage />} />

          {/* auth route */}
          <Route element={<AuthRoute />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          <Route path="/verify" element={<OtpPage />} />

          {/* private route */}
          <Route element={<PrivateRoute />}>
            <Route path="/my-orders" element={<OrdersPage />} />
            <Route path="/bookmarks" element={<BookmarkPage />} />
            <Route path="/setting" element={<SettingPage />}>
              <Route path="account" element={<AccountPage />} />
              <Route path="address" element={<AddressPage />} />
            </Route>
          </Route>

          {/* admin route */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="product" element={<AdminProductPage />} />
            <Route path="product/add" element={<AdminAddProductPage />} />
            <Route path="product/:id" element={<AdminProductDetailPage />} />
            <Route path="orders" element={<AdminOrderPage />} />

            <Route path="users" element={<AdminUserPage />} />
          </Route>
        </Routes>
        <Footer />
      </>
    </QueryClientProvider>
  );
}

export default App;
