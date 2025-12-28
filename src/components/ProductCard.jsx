// import React from 'react'
import { FaStar } from "react-icons/fa";

import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(addToCart(product));
    alert("Product added successfully");
  };
  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white shadow-md rounded-lg border overflow-hidden relative transform transition-transform duration-300 hover:scale-105">
        <div className="p-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-48 object-contain mb-4"
          />
          <h3 className="text-lg font-semibold text-gray-800">
            {product.name}
          </h3>
          <p className="text-gray-600 mt-1">${product.price}</p>
          <div className="flex items-center mt-2">
            {[...Array(4)].map((_, index) => (
              <FaStar key={index} className="text-yellow-500" />
            ))}
          </div>
        </div>

        <div className="absolute bottom-4 right-4">
          <button
            onClick={(e) => handleAddToCart(e, product)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium  transition-colors duration-300 shadow-md"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
