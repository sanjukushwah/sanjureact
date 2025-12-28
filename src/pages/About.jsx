<div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
  <h3 className="text-sm font-semibold mb-5">CART TOTAL</h3>
  <div className="flex justify-between mb-5 border-b pb-1">
    <span className="text-sm">Total Items:</span>
    <span>{cart.totalQuantity}</span>
  </div>
  <div className="mb-4 border-b pb-2">
    <p>Shipping:</p>
    <p className="ml-2">Shipping to:{""}</p>
    <span className="text-xs font-bold">{address}</span>
    <button className="text-blue-500 hover:underline mt-1 ml-2">
      change address
    </button>
  </div>

  <div className="flex justify-between mb-4">
    <span>Total Price:</span>
    <span>{cart.totalPrice}</span>
  </div>
  <button className="w-full bg-red-600 text-white py-2 hover:bg-red-800">
    Proceed to checkout
  </button>
</div>;
