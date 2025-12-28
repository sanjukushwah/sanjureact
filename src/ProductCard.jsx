import React from "react";

const ProductCard = () => {
  return (
    <>
      <div className="max-w-sm mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        {/* Product Listing Section */}
        <div className="p-6">
          <h1 className="text-xl font-bold text-gray-800 mb-4">
            Padding Listing
          </h1>

          <ul className="space-y-2 mb-6">
            <li className="flex items-center">
              <span className="text-gray-600 mr-2">1 *</span>
              <span className="text-gray-800">Flashlight</span>
            </li>
            <li className="flex items-center">
              <span className="text-gray-600 mr-2">1 *</span>
              <span className="text-gray-800">USB charging cable</span>
            </li>
          </ul>

          <div className="border-t border-gray-200 my-4"></div>
        </div>

        {/* Product Details Section */}
        <div className="px-6 pb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Care 4 LED Inspection Lights...
          </h2>

          <div className="row">
            <div className="space-y-2 mb-4">
              <div className="flex space-x-2">
                <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                  IP64
                </span>
                <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                  IP65
                </span>
              </div>

              <p className="text-sm text-gray-600">DC 12V</p>
              <p className="text-sm text-gray-600">6000K (Daylight Alei)</p>
            </div>
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md transition duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
