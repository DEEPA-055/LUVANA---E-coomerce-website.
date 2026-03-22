import React from "react";
import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="container-px mx-auto py-14 text-center">
      <div className="max-w-lg mx-auto p-8 rounded-2xl border bg-white">
        <div className="text-4xl">✅</div>
        <h1 className="text-2xl font-bold mt-2">Thank you for your order!</h1>
        <p className="text-gray-600 mt-2">Your payment was successful. A confirmation has been sent to your email.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/shop" className="px-5 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition">Continue Shopping</Link>
          <Link to="/" className="px-5 py-2 rounded-lg border hover:border-purple-600 hover:text-purple-700 transition">Go Home</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;



