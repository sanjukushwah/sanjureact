// import React from 'react'

import { useNavigate } from "react-router-dom";

const Order = ({ order }) => {
  const navigate = useNavigate();
  return (
    <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
      <h2 className="text-2xl font-semibold mb-4">Thank you for your order.</h2>
      <p className="text-lg mb-4">
        Your order has been placed successfully.you will receive an email
        confirmation shortly.
      </p>
      <div className="mt-6 m-4 border rounded-lg bg-gray-100">
        <h3 className="text-lg font-semibold mb-2">order Summary</h3>
        <p>order Number:{order.orderNumber}</p>
        <div className="mt-4">
          <h2 className="text-md font-semibold mb-2">Shipping Information</h2>
          <p>Address:{order.shippingInfomation.address}</p>
          <p>City:{order.shippingInfomation.city}</p>
          <p>Zip:{order.shippingInfomation.zip}</p>
        </div>
        <div className="mt-4">
          <h3 className="text-md font-semibold mb-2">Products ordered </h3>
          {order.products.map((product) => (
            <div key={product.id} className="flex justify-between mt-2">
              <p>
                {product.name} X {product.quantity}
              </p>
              <p>{product.price * product.quantity}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between">
          <span>total Price:</span>
          <span className="font-semibold">{order.totalPrice}</span>
        </div>
        <div className="mt-6">
          <button className="bg-green-500 text-white py-2 px-4 hover:bg-green-600">
            Order tracking
          </button>
          <button
            className="ml-4 bg-red-600 text-white py-2 px-4 hover:bg-red-800"
            onClick={() => navigate("/")}
          >
            Continue shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Order;
