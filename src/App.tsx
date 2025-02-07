import { Route, Routes } from "react-router";
import "./App.css";
import Header from "./components/Header/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer/Footer";
import ProductPage from "./pages/ProductPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import DetailPage from "./pages/DetailPage";
import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import OtpPage from "./pages/OtpPage";
import SignupDetailPage from "./pages/SignupDetailPage";

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <div>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:categoryParams" element={<ProductPage />} />
          <Route path="/product/detail/:id" element={<DetailPage/>} />
          <Route path="/product/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage/> } />
          <Route path="/opt" element={<OtpPage/>} />
          <Route path="/signup" element={<SignupDetailPage/>} />
          <Route path="/login" element={<LoginPage/>} />
        </Routes>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}

export default App;