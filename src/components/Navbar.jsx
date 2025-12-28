import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import Model from "./Model";
import Login from "./Login";
import Register from "./Register";
import { setSearchTerm } from "../redux/productSlice";

const Navbar = () => {
  const [isModelOpen, setIsModelOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const [search, setSearch] = useState();
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(search));
    navigate(`/filter-data`);
    console.log(search);
  };
  const openSignUp = () => {
    setIsLogin(false);
    setIsModelOpen(true);
  };
  const openLogin = () => {
    setIsLogin(true);
    setIsModelOpen(true);
  };

  const products = useSelector((state) => state.cart.products);
  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 md:px-16 lg:px-24 py-4 flex justify-between items-start">
          <div className="text-2xl font-bold">
            <Link to="/">E-Shop</Link>
          </div>

          <div className="relative flex-0 ">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="search product"
                className="min-w-full border py-1 px-4 rounded-md border-green-600"
                onChange={(e) => setSearch(e.target.value)}
              />
              <FaSearch className="absolute right-3 top-3 text-red-500"></FaSearch>
            </form>
          </div>
          <div className="flex items-center justify-center space-x-10 py-4 text-md font-bold">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/category" className="hover:underline">
              Category
            </Link>
            <Link to="/shop" className="hover:underline">
              Products
            </Link>
            <Link to="/contact" className="hover:underline">
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <FaShoppingCart className="text-lg" />
              {products.length > 0 && (
                <span className="absolute top-0 text-xs w-3 left-3 bg-red-600 rounded-full flex justify-center items-center text-white">
                  {products.length}
                </span>
              )}
            </Link>
            <button
              className="hidden md:block"
              onClick={() => setIsModelOpen(true)}
            >
              Login | Register
            </button>
            <button className="block md:hidden">
              <FaUser></FaUser>
            </button>
          </div>
        </div>

        <Model isOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
          {isLogin ? (
            <Login openSignUp={openSignUp} />
          ) : (
            <Register openLogin={openLogin} />
          )}
        </Model>
      </nav>
    </>
  );
};

export default Navbar;
