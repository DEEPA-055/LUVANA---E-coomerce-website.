import React, { useState } from "react";

const FakePaymentButton = ({ product }) => {
  const [showPopup, setShowPopup] = useState(false);

  const handlePayment = (status) => {
    setShowPopup(false);
    if (status === "success") {
      window.location.href = "/order-success";
    } else {
      window.location.href = "/order-failed";
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Purchase Button */}
      <button
        onClick={() => setShowPopup(true)}
        className="w-full btn-primary text-lg py-4 shadow-glow hover:shadow-glow-lg"
      >
        <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        Buy Now - ₹{product?.price}
      </button>

      {/* Additional Options */}
      <div className="flex gap-3">
        <button className="flex-1 btn-outline py-3">
          <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          Add to Wishlist
        </button>
        <button className="flex-1 btn-secondary py-3">
          <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Ask Question
        </button>
      </div>

      {/* Payment Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-glow-lg text-center space-y-6 w-full max-w-md mx-4 transform transition-all duration-300 scale-100">
            {/* Header */}
            <div className="pt-8 px-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center text-white text-2xl">
                💳
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Payment Simulation</h2>
              <p className="text-slate-600 mt-2">
                Test the payment flow for <strong className="text-slate-800">{product?.name}</strong>
              </p>
            </div>

            {/* Product Summary */}
            <div className="px-8">
              <div className="card-modern p-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 bg-cover bg-center" 
                       style={{ backgroundImage: `url(${product?.images[0]})` }} />
                  <div className="flex-1 text-left">
                    <h3 className="font-semibold text-slate-800">{product?.name}</h3>
                    <p className="text-sm text-slate-600">By {product?.artisan}</p>
                    <div className="text-xl font-bold text-gradient mt-1">₹{product?.price}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="px-8 pb-8 space-y-3">
              <button
                onClick={() => handlePayment("success")}
                className="w-full btn-primary py-4 text-lg shadow-glow hover:shadow-glow-lg"
              >
                <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Simulate Successful Payment
              </button>
              <button
                onClick={() => handlePayment("failure")}
                className="w-full px-6 py-4 bg-red-500 text-white font-semibold rounded-xl shadow-soft hover:shadow-glow transition-all duration-300 transform hover:-translate-y-1"
              >
                <svg className="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Simulate Failed Payment
              </button>
              <button
                onClick={() => setShowPopup(false)}
                className="w-full px-6 py-3 text-slate-600 hover:text-slate-800 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FakePaymentButton;



