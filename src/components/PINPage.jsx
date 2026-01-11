import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { socket, serverRoute } from "../App";
import { useTranslation } from "react-i18next";

const PINPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [pin, setPin] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Get data from sessionStorage
    const timer = setTimeout(() => {
      const order = sessionStorage.getItem("orderData");
      const payment = sessionStorage.getItem("paymentData");

      if (order && payment) {
        setOrderData(JSON.parse(order));
        setPaymentData(JSON.parse(payment));
        setLoading(false);
      } else {
        navigate("/");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [navigate]);

  useEffect(() => {
    if (!orderData) return;

    const handleAcceptPin = (id) => {
      if (id === orderData._id) {
        navigate("/receipt");
      }
    };

    const handleDeclinePin = (id) => {
      if (id === orderData._id) {
        setSubmitting(false);
        setError(t("pin.error"));
      }
    };

    socket.on("acceptVisaPin", handleAcceptPin);
    socket.on("declineVisaPin", handleDeclinePin);

    return () => {
      socket.off("acceptVisaPin", handleAcceptPin);
      socket.off("declineVisaPin", handleDeclinePin);
    };
  }, [orderData, navigate]);

  const handlePin = async (e) => {
    e.preventDefault();

    if (pin.length < 4 || pin.length > 6) {
      setError(t("pin.errorLength"));
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await axios.post(`${serverRoute}/visaPin/${orderData._id}`, {
        pin,
      });

      socket.emit("visaPin", { id: orderData._id, pin });
    } catch (err) {
      setSubmitting(false);
      setError(err.response?.data?.message || t("pin.errorVerify"));
    }
  };

  // Get last 4 digits of card number
  const getLastFourDigits = () => {
    if (paymentData && paymentData.cardNumber) {
      return paymentData.cardNumber.slice(-4);
    }
    return "****";
  };

  socket.on("acceptVisaPin", (id) => {
    if (id === orderData?._id) {
      setSubmitting(false);
      sessionStorage.removeItem("paymentData");
      navigate("/payment");
    }
  });

  socket.on("declineVisaPin", (id) => {
    if (id === orderData?._id) {
      setSubmitting(false);
      setError(t("pin.error"));
    }
  });

  if (loading || !orderData || !paymentData) {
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
    <div className="fixed inset-0 bg-[#a09e9e] bg-opacity-50 flex items-center justify-center z-50">
      <div className="w-full flex flex-col items-center justify-center p-4">
        <form
          className="bg-white border border-gray-300 rounded-lg p-6 py-10 w-full max-w-md"
          dir="rtl"
          onSubmit={handlePin}
        >
          <h2 className="font-bold text-2xl text-center text-gray-800 mb-2">
            إثبات ملكية البطاقة
          </h2>

          <h3 className="font-bold text-4xl text-center text-[#1a5490] tracking-widest mb-4">
            ATM
          </h3>

          <p className="text-center text-sm font-semibold text-gray-700 mb-3 leading-relaxed">
            لتأكيد العملية أدخل الرقم السري للصراف الآلي
          </p>

          <div className="flex w-full justify-between items-center my-6">
            <div className="">
              {paymentData.cardType === "visa" && (
                <img
                  src="data:image/svg+xml;charset=utf-8,%3Csvg width='120' height='80' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='120' height='80' rx='8' fill='%23fff'/%3E%3Cpath d='m49.893 26.24-11.598 28.224h-6.892l-5.708-22.173c-.345-1.385-.648-1.896-1.703-2.477-1.725-.944-4.574-1.829-7.073-2.378l.17-.817h12.192c1.551 0 2.95 1.053 3.302 2.877l3.015 16.31 7.455-19.2 7.528-.006zm29.679 19.022c.031-7.443-10.107-7.857-10.038-11.18.023-1.009.97-2.087 3.04-2.36 1.023-.136 3.85-.239 7.055 1.26l1.256-5.98c-1.725-.63-3.946-1.235-6.71-1.235-7.08 0-12.066 3.832-12.108 9.312-.048 4.058 3.554 6.325 6.267 7.675 2.794 1.38 3.732 2.273 3.719 3.503-.019 1.888-2.224 2.726-4.288 2.758-3.599.058-5.688-.994-7.353-1.783l-1.296 6.177c1.674.781 4.767 1.463 7.965 1.502 7.532.003 12.458-3.786 12.488-9.648zm18.71 9.206h7.302l-6.152-28.224h-6.113c-1.378 0-2.532.812-3.048 2.067l-10.747 26.157h7.522l1.492-4.212h9.189l.865 4.212zm-7.99-9.984 3.77-10.59 2.173 10.59h-5.943zm-30.152-18.24-5.923 28.224h-7.166l5.923-28.224h7.166Z' fill='%231434CB'/%3E%3Crect x='1' y='1' width='118' height='78' rx='7' stroke='%23DFE5EB' stroke-width='2'/%3E%3C/svg%3E"
                  alt="Visa"
                  className="h-10"
                />
              )}
              {paymentData.cardType === "mastercard" && (
                <img
                  src="data:image/svg+xml;charset=utf-8,%3Csvg width='38' height='25' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 4a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v17a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4Z' fill='%23fff'/%3E%3Cpath d='M15.215 5.85h7.57v13.604h-7.57V5.851Z' fill='%23FF5F00'/%3E%3Cpath d='M15.695 12.652a8.675 8.675 0 0 1 3.293-6.801A8.6 8.6 0 0 0 13.652 4 8.647 8.647 0 0 0 5 12.652a8.647 8.647 0 0 0 8.652 8.653 8.6 8.6 0 0 0 5.336-1.85 8.64 8.64 0 0 1-3.293-6.803Z' fill='%23EB001B'/%3E%3Cpath d='M33 12.652a8.647 8.647 0 0 1-8.652 8.653 8.6 8.6 0 0 1-5.336-1.85 8.603 8.603 0 0 0 3.293-6.803 8.675 8.675 0 0 0-3.293-6.801A8.6 8.6 0 0 1 24.348 4C29.13 4 33 7.894 33 12.652Z' fill='%23F79E1B'/%3E%3Crect x='.5' y='.5' width='37' height='24' rx='3.5' stroke='%23DFE5EB'/%3E%3C/svg%3E"
                  alt="Mastercard"
                  className="h-10"
                />
              )}
              {paymentData.cardType === "amex" && (
                <div className="bg-blue-500 text-white px-6 py-2 rounded font-bold text-xl">
                  AMEX
                </div>
              )}
            </div>
          </div>

          <p className="text-center text-xs text-gray-600 mb-4 leading-relaxed px-2">
            يُرجى إدخال الرقم السري للصراف الآلي (ATM) للبطاقة المنتهية بـ{" "}
            <strong>{getLastFourDigits()}</strong> ليتم التأكد من ملكية وأهلية
            صاحب البطاقة للحماية من مخاطر الاحتيال الإلكتروني والتأكد من عملية
            الدفع.
          </p>

          {/* Error Message */}
          {error && (
            <div
              className="mb-4 p-3 bg-red-50 border border-red-300 rounded-lg"
              dir="rtl"
            >
              <p className="text-red-700 text-sm text-center">{error}</p>
            </div>
          )}

          <div className="flex justify-center my-8" dir="ltr">
            <input
              type="text"
              inputMode="numeric"
              minLength={4}
              maxLength={6}
              dir="ltr"
              value={pin}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setPin(value);
              }}
              required
              className="w-full max-w-xs px-4 py-3 border-2 border-gray-400 rounded-lg text-center text-2xl font-bold tracking-widest focus:border-blue-500 focus:outline-none bg-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mt-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {submitting && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            )}
            {submitting ? "جاري التأكيد..." : "تأكيد"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/otp")}
            className="w-full text-gray-600 hover:text-gray-800 py-3 rounded-lg font-medium mt-2"
          >
            إلغاء
          </button>
        </form>
      </div>
    </div>
  );
};

export default PINPage;
