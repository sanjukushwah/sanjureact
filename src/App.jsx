import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import FilterData from "./pages/FilterData";
import ProductDetail from "./pages/ProductDetail";
import Login from "./components/Login";
import Sidebar from "./components/Sidebar";
import Contact from "./pages/Contact";

// import { Categories } from "./assets/mockData";
import Category from "./pages/Category";

function App() {
  const [order, setOrder] = useState(null);
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<Cart />} />

          <Route path="/checkout" element={<Checkout setOrder={setOrder} />} />
          <Route
            path="/order-confirmation"
            element={<Checkout order={order} />}
          />
          <Route path="/filter-data" element={<FilterData />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/category" element={<Category />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="*" element={<h1>Page Not Found</h1>} />
          {/* Add more routes here */}
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
