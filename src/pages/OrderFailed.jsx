import React from "react";
import { Link } from "react-router-dom";

const OrderFailed = () => {
  return (
    <div className="container-px mx-auto py-14 text-center">
      <div className="max-w-lg mx-auto p-8 rounded-2xl border bg-white">
        <div className="text-4xl">❌</div>
        <h1 className="text-2xl font-bold mt-2">Payment failed</h1>
        <p className="text-gray-600 mt-2">Something went wrong with your payment. Please try again.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/shop" className="px-5 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition">Retry Purchase</Link>
          <Link to="/" className="px-5 py-2 rounded-lg border hover:border-purple-600 hover:text-purple-700 transition">Go Home</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderFailed;



