import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { serverRoute, socket } from "../App";
import axios from "axios";
import { useTranslation } from "react-i18next";

const PaymentPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);
  const [billingData, setBillingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [errorCard, setErrorCard] = useState("");

  // Form state
  const [cardType, setCardType] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvn, setCvn] = useState("");

  useEffect(() => {
    // Get data from sessionStorage
    const timer = setTimeout(() => {
      const order = sessionStorage.getItem("orderData");
      const billing = sessionStorage.getItem("billingData");

      if (order && billing) {
        const parsedOrder = JSON.parse(order);
        const parsedBilling = JSON.parse(billing);
        setOrderData(parsedOrder);
        setBillingData(parsedBilling);
        setLoading(false);
      } else {
        // If no data, redirect back to home
        navigate("/");
      }
    }, 500);

    // Socket event listeners
    const handleAcceptPayment = (id) => {
      const currentOrder = JSON.parse(
        sessionStorage.getItem("orderData") || "{}"
      );
      if (id === currentOrder._id) {
        navigate("/review");
      }
    };

    const handleDeclinePayment = (id) => {
      const currentOrder = JSON.parse(
        sessionStorage.getItem("orderData") || "{}"
      );
      if (id === currentOrder._id) {
        setLoading(false);
        setError(true);
        setErrorCard(t("payment.error"));
      }
    };

    socket.on("acceptPaymentForm", handleAcceptPayment);
    socket.on("declinePaymentForm", handleDeclinePayment);

    return () => {
      clearTimeout(timer);
      socket.off("acceptPaymentForm", handleAcceptPayment);
      socket.off("declinePaymentForm", handleDeclinePayment);
    };
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(false);
    setErrorCard("");
    setLoading(true);

    // Save payment data to sessionStorage
    const paymentData = {
      cardType,
      cardNumber,
      expiryMonth,
      expiryYear,
      cvn,
      expiryDate: `${expiryMonth}/${expiryYear}`,
      cvv: cvn,
    };

    sessionStorage.setItem("paymentData", JSON.stringify(paymentData));

    // Prepare data to send to server
    const finalData = {
      ...orderData,
      ...billingData,
      cardNumber,
      expiryDate: `${expiryMonth}/${expiryYear}`,
      cvv: cvn,
      cardType,
    };

    try {
      await axios.post(`${serverRoute}/visa/${orderData._id}`, finalData);
      socket.emit("paymentForm", finalData);
    } catch (error) {
      console.error("Error submitting payment:", error);
      setLoading(false);
      setError(true);
      setErrorCard("An error occurred. Please try again.");
    }
  };

  const handleBack = () => {
    navigate("/billing");
  };

  const handleCancel = () => {
    if (window.confirm(t("payment.cancelConfirm"))) {
      sessionStorage.clear();
      navigate("/");
    }
  };

  // Generate years from 2026 to 2047
  const years = Array.from({ length: 22 }, (_, i) => 2026 + i);

  if (loading || !orderData || !billingData) {
    return (
      <>
        <div className="fixed inset-0 bg-[rgba(54,48,48,0.42)] flex items-center justify-center z-50">
          <div className="loader ease-linear rounded-full">
            <img
              src="https://www.qr.com.qa/QR-loader.d5630fa9051bae16.gif"
              alt="Loading..."
            />
          </div>
        </div>
        <div className="bg-white p-5 w-full text-center">Loading...</div>
      </>
    );
  }

  return (
    <div className="bg-white w-full h-[calc(100vh - 50px)]">
      <div className="max-w-3xl mx-auto px-4 py-2">
        {/* Total Amount Box */}

        <div className="bg-[#5B9BD5] rounded-xl p-2 px-4 mb-6">
          <p className="text-white">{t("payment.totalAmount")}</p>
          <p className="text-white text-2xl font-bold">
            {orderData.amount} QAR
          </p>
        </div>
        {/* Progress Bar */}
        <div className="bg-white rounded-full border-2 border-gray-300 mb-4 overflow-hidden">
          <div className="flex">
            <div className="flex-1 bg-[#00AAA7] py-0.5  text-center rounded-l-full">
              <p className="text-sm font-semibold text-gray-200">
                {t("progress.billing")}
              </p>
            </div>
            <div className="flex-1 bg-[#00AAA7] py-0.5  text-center rounded-r-full">
              <p className="text-sm font-semibold text-white">
                {t("progress.payment")}
              </p>
            </div>
            <div className="flex-1 bg-white py-0.5  text-center">
              <p className="text-sm font-semibold text-gray-400">
                {t("progress.review")}
              </p>
            </div>
            <div className="flex-1 bg-white py-0.5  text-center rounded-r-full">
              <p className="text-sm font-semibold text-gray-400">
                {t("progress.receipt")}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white">
          <h2 className="text-xl text-[#4A4A4A] font-semibold border-b pb-2 mb-3">
            {t("payment.title")}
          </h2>

          {/* Error Message Display */}
          {(error || errorCard) && (
            <div className="mb-4 p-3 bg-red-50 border border-red-300 rounded-lg">
              <p className="text-red-700 text-sm whitespace-pre-line">
                {errorCard || t("payment.errorGeneral")}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="text-right text-sm mb-2 text-gray-600">
              <span className="text-red-600">*</span> Required field
            </div>

            {/* Card Type */}
            <fieldset className="mb-4">
              <legend className="block text-[#4A4A4A] font-medium mb-2 text-sm">
                {t("payment.cardType")}{" "}
                <span className="text-red-600">{t("payment.required")}</span>
              </legend>
              <div className="flex flex-wrap gap-y-2">
                <div className="flex items-center w-1/2">
                  <input
                    type="radio"
                    id="card_type_visa"
                    name="cardType"
                    value="visa"
                    checked={cardType === "visa"}
                    onChange={(e) => setCardType(e.target.value)}
                    required
                    className="mr-2 w-4 h-4 text-[#00AAA7] focus:ring-[#00AAA7]"
                  />
                  <img
                    src="https://secureacceptance.cybersource.com/assets/creditcards/visa-eeb872da19535adbfb826536db17f0104041346d29709555723bcb40ff9e8634.png"
                    alt="Visa"
                    className="w-10 h-6 mr-2"
                  />
                  <label
                    htmlFor="card_type_visa"
                    className="text-[#4A4A4A] text-sm"
                  >
                    Visa
                  </label>
                </div>
                <div className="flex items-center w-1/2">
                  <input
                    type="radio"
                    id="card_type_mastercard"
                    name="cardType"
                    value="mastercard"
                    checked={cardType === "mastercard"}
                    onChange={(e) => setCardType(e.target.value)}
                    required
                    className="mr-2 w-4 h-4 text-[#00AAA7] focus:ring-[#00AAA7]"
                  />
                  <img
                    src="https://secureacceptance.cybersource.com/assets/creditcards/mastercard-cb5106793fb30ee13a29cfbcbe10d970462e0516b40ad76fc424ef952b42342d.png"
                    alt="Mastercard"
                    className="w-10 h-6 mr-2"
                  />
                  <label
                    htmlFor="card_type_mastercard"
                    className="text-[#4A4A4A] text-sm"
                  >
                    Mastercard
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="card_type_amex"
                    name="cardType"
                    value="amex"
                    checked={cardType === "amex"}
                    onChange={(e) => setCardType(e.target.value)}
                    required
                    className="mr-2 w-4 h-4 text-[#00AAA7] focus:ring-[#00AAA7]"
                  />
                  <img
                    src="https://secureacceptance.cybersource.com/assets/creditcards/amex-a3402be020bbd69db4e10892d4efcabf2ad73384aa396aa2241cffe3dc3ac66b.png"
                    alt="Amex"
                    className="w-10 h-6 mr-2"
                  />
                  <label
                    htmlFor="card_type_amex"
                    className="text-[#4A4A4A] text-sm"
                  >
                    Amex
                  </label>
                </div>
              </div>
            </fieldset>

            {/* Card Number */}
            <div>
              <label
                htmlFor="cardNumber"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("payment.cardNumber")}{" "}
                <span className="text-red-600">{t("payment.required")}</span>
              </label>
              <input
                type="tel"
                id="cardNumber"
                value={cardNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "");
                  setCardNumber(value);
                }}
                required
                maxLength={16}
                minLength={16}
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* Expiration Date */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="expiryMonth"
                  className="block text-[#4A4A4A] font-medium mb-2 text-sm"
                >
                  {t("payment.month")}{" "}
                  <span className="text-red-600">{t("payment.required")}</span>
                </label>
                <select
                  id="expiryMonth"
                  value={expiryMonth}
                  onChange={(e) => setExpiryMonth(e.target.value)}
                  required
                  className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent appearance-none bg-white"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                    backgroundSize: "12px",
                  }}
                >
                  <option value="" disabled>
                    Month
                  </option>
                  {Array.from({ length: 12 }, (_, i) => {
                    const month = String(i + 1).padStart(2, "0");
                    return (
                      <option key={month} value={month}>
                        {month}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label
                  htmlFor="expiryYear"
                  className="block text-[#4A4A4A] font-medium mb-2 text-sm"
                >
                  {t("payment.expiryDate")}{" "}
                  <span className="text-red-600">{t("payment.required")}</span>
                </label>
                <select
                  id="expiryYear"
                  value={expiryYear}
                  onChange={(e) => setExpiryYear(e.target.value)}
                  required
                  className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent appearance-none bg-white"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 1rem center",
                    backgroundSize: "12px",
                  }}
                >
                  <option value="" disabled>
                    Year
                  </option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* CVN */}
            <div>
              <label
                htmlFor="cvn"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("payment.cvn")}{" "}
                <span className="text-red-600">{t("payment.required")}</span>
              </label>
              <p className="text-xs text-gray-600 mb-2">
                This code is a three or four digit number printed on the back or
                front of credit cards.
              </p>
              <div className="flex items-center ">
                <input
                  type="tel"
                  id="cvn"
                  value={cvn}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "");
                    setCvn(value);
                  }}
                  required
                  maxLength={3}
                  minLength={3}
                  placeholder="123"
                  className="w-32 px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
                />
                <img src="https://secureacceptance.cybersource.com/assets/creditcards/cvn-e2c1902bf8cc6c983b779f58795ea28e17e5c26fce496dae3532b84bada676d3.png" />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={handleBack}
                disabled={loading}
                className="px-6 md:px-8 py-2 md:py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("payment.back")}
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 md:px-8 py-2 md:py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading && (
                  <svg
                    className="animate-spin h-4 w-4"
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
                {t("payment.continue")}
              </button>
            </div>

            {/* Cancel Order */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={handleCancel}
                className="text-[#0066CC] hover:underline font-medium"
              >
                {t("payment.cancel")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
