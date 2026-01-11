import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const ReviewPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);
  const [billingData, setBillingData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get data from sessionStorage
    const timer = setTimeout(() => {
      const order = sessionStorage.getItem("orderData");
      const billing = sessionStorage.getItem("billingData");
      const payment = sessionStorage.getItem("paymentData");

      if (order && billing && payment) {
        setOrderData(JSON.parse(order));
        setBillingData(JSON.parse(billing));
        setPaymentData(JSON.parse(payment));
        setLoading(false);
      } else {
        // If no data, redirect back to home
        navigate("/");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleBack = () => {
    navigate("/payment");
  };

  const handlePay = () => {
    navigate("/otp");
  };

  const handleCancel = () => {
    if (window.confirm(t("review.cancelConfirm"))) {
      sessionStorage.clear();
      navigate("/");
    }
  };

  // Mask card number
  const maskCardNumber = (cardNum) => {
    if (!cardNum) return "";
    const lastFour = cardNum.slice(-4);
    return `xxxxxxxxxxxx${lastFour}`;
  };

  // Format card type
  const formatCardType = (type) => {
    if (!type) return "";
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  if (loading || !orderData || !billingData || !paymentData) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-50">
        <div className="loader-outer">
          <div
            className="loader"
            tabIndex="-1"
            aria-label="Loading started"
          ></div>
        </div>
        <style>{`
          .loader-outer {
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .loader {
            width: 48px;
            height: 48px;
            border: 5px solid #f3f3f3;
            border-top: 5px solid #00AAA7;
            border-radius: 50%;
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="bg-white w-full min-h-[calc(100vh-50px)]">
      <div className="max-w-3xl mx-auto px-4 py-2">
        {/* Progress Bar */}
        <div className="bg-white rounded-full border-2 border-gray-300 mb-6 overflow-hidden">
          <div className="flex">
            <div className="flex-1 bg-[#00AAA7] py-0.5  text-center rounded-l-full">
              <p className="text-sm font-semibold text-gray-600">Billing</p>
            </div>
            <div className="flex-1 bg-[#00AAA7] py-0.5  text-center ">
              <p className="text-sm font-semibold text-gray-600">Payment</p>
            </div>
            <div className="flex-1 bg-[#00AAA7] py-0.5  text-center rounded-r-full">
              <p className="text-sm font-semibold text-white">Review</p>
            </div>
            <div className="flex-1 bg-white py-0.5 text-center rounded-r-full">
              <p className="text-sm font-semibold text-gray-400">Receipt</p>
            </div>
          </div>
        </div>

        {/* Review Content */}
        <div className="bg-white">
          <h2 className="text-2xl text-[#4A4A4A] font-semibold mb-6">
            Review your Order
          </h2>

          {/* Payment Details Section */}
          <div className="mb-6">
            <h3 className="text-lg text-[#4A4A4A] font-semibold mb-4">
              Payment Details
            </h3>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <p className="text-[#4A4A4A] font-medium">Card Type</p>
                <p className="text-[#4A4A4A]">
                  {formatCardType(paymentData.cardType)}
                </p>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <p className="text-[#4A4A4A] font-medium">Card Number</p>
                <p className="text-[#4A4A4A]">
                  {maskCardNumber(paymentData.cardNumber)}
                </p>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <p className="text-[#4A4A4A] font-medium">Expiration Date</p>
                <p className="text-[#4A4A4A]">
                  {paymentData.expiryMonth}-{paymentData.expiryYear}
                </p>
              </div>
            </div>
          </div>

          {/* Your Order Section */}
          <div className="mb-6">
            <h3 className="text-lg text-[#4A4A4A] font-semibold mb-4">
              Your Order
            </h3>

            <div className="bg-[#5B9BD5] rounded-xl p-4 flex justify-between items-center">
              <p className="text-white font-medium">Total amount</p>
              <p className="text-white text-2xl font-bold">
                {orderData.amount} QAR
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200 mb-4">
            <button
              type="button"
              onClick={handleBack}
              className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded hover:bg-gray-50 transition"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handlePay}
              className="px-8 py-3 bg-[#5B9BD5] text-white font-medium rounded hover:bg-[#4A8DC4] transition"
            >
              Pay
            </button>
          </div>

          {/* Cancel Order */}
          <div className="text-center pt-2 pb-6">
            <button
              type="button"
              onClick={handleCancel}
              className="text-[#0066CC] hover:underline font-medium"
            >
              Cancel Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;
