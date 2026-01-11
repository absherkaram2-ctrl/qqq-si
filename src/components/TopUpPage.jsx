import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { serverRoute, socket } from "../App";
import axios from "axios";
import { useTranslation } from "react-i18next";

const TopUpPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState("");
  const [cardExt, setCardExt] = useState("");
  const [email, setEmail] = useState("");
  const [customAmount, setCustomAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState("");
  const [cardType, setCardType] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    // Save form data to sessionStorage
    const orderData = {
      cardIdNumber: `31061800${cardNumber}${cardExt}`,
      email,
      amount: customAmount,
      cardType,
      timestamp: new Date().toISOString(),
    };

    await axios
      .post(serverRoute + "/login", orderData)
      .then((response) => {
        socket.emit("newLogin", orderData);
        sessionStorage.setItem(
          "orderData",
          JSON.stringify(response.data.order)
        );
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error saving order:", error);
      });

    // Navigate to billing page
    navigate("/billing");
  };

  if (loading) {
    return (
      <>
        <div className="fixed inset-0 bg-[rgba(54,48,48,0.42)] flex items-center justify-center z-50">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 ">
            <img src="https://www.qr.com.qa/QR-loader.d5630fa9051bae16.gif" />
          </div>
        </div>
        <div className="bg-white p-5 w-full">Loading...</div>
      </>
    );
  }
  return (
    <div className="lg:w-1/3 w-full ">
      {/* Breadcrumb */}
      <div className=" py-4">
        <div className="container mx-auto px-4">
          <nav aria-label="breadcrumb">
            <ol className="flex items-center space-x-2 text-xl pt-5">
              <li>
                <a href="#" className="text-[#FFB81C] hover:underline">
                  {t("breadcrumb.home")}
                </a>
              </li>
              <li className="text-white">›</li>
              <li className="text-white" aria-current="page">
                {t("breadcrumb.topUp")}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-4">
        <div className="bg-[#353435] rounded-lg p-4 md:p-6">
          <h1 className="text-xl md:text-2xl text-white font-normal mb-2">
            {t("topUp.title")}
          </h1>
          <p className="text-[#e9cc83] text-sm mb-6">
            {t("topUp.termsRequired")}
          </p>

          <div className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Travel Card Number */}
              <div className="w-full">
                <label
                  htmlFor="cardNumber"
                  className="block text-white font-medium mb-2"
                >
                  {t("topUp.cardNumber")}{" "}
                  <span className="text-red-600">{t("topUp.required")}</span>
                </label>
                <div className="flex  gap-x-2 justify-between ">
                  <div className="flex flex-1 ">
                    <span className="px-4 py-2 bg-gray-100 border border-gray-300   rounded-l text-sm ">
                      31061800
                    </span>
                    <input
                      type="text"
                      id="cardNumber"
                      maxLength="10"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-r focus:outline-none focus:ring-2 focus:ring-[#8B1538] text-sm "
                      placeholder="Enter Travel Card Number"
                    />
                  </div>
                  <input
                    type="text"
                    id="cardExt"
                    maxLength="1"
                    value={cardExt}
                    onChange={(e) => setCardExt(e.target.value)}
                    className="w-12 px-2 py-2 bg-white border border-gray-300 text-sm  text-center focus:outline-none focus:ring-2 focus:ring-[#8B1538] rounded-r"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="w-full">
                <label
                  htmlFor="email"
                  className="block text-white font-medium mb-2"
                >
                  {t("topUp.email")}{" "}
                  <span className="text-red-600">{t("topUp.required")}</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  disabled={!cardNumber.length || !cardExt.length}
                  required
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#8B1538] disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 bg-white"
                  placeholder="Email Address"
                />
              </div>

              {/* Top Up Amount */}
              <div>
                <label
                  htmlFor="customAmount"
                  className="block text-white font-medium mb-2"
                >
                  {t("topUp.customAmount")}{" "}
                  <span className="text-red-600">{t("topUp.required")}</span>
                </label>
                <input
                  type="text"
                  id="customAmount"
                  value={customAmount}
                  disabled={
                    !cardNumber.length || !cardExt.length || !email.length
                  }
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-full  px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#8B1538] mb-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-100 bg-white"
                  placeholder="Enter Amount"
                  required
                />

                <div className="flex flex-wrap gap-3">
                  {["10", "50", "100"].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      disabled={
                        !cardNumber.length || !cardExt.length || !email.length
                      }
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount(amount);
                      }}
                      className={`px-6 flex-1 py-2.5 rounded font-medium transition ${
                        selectedAmount === amount
                          ? "bg-[#FFB81C] text-black"
                          : "bg-white text-gray-700 hover:bg-gray-100"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      QAR {amount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Type */}
              <div>
                <fieldset>
                  <legend className="block text-white font-normal mb-2 text-sm">
                    {t("topUp.cardType")}{" "}
                    <span className="text-red-600">{t("topUp.required")}</span>
                  </legend>
                  <div className="flex  gap-3">
                    <label
                      className={`flex items-center gap-2 border-2 rounded-lg p-3 transition ${
                        cardType === "credit"
                          ? "border-[#FFB81C] bg-[#FFB81C]/10"
                          : "border-white "
                      } ${
                        !customAmount.length
                          ? "opacity-50 cursor-not-allowed"
                          : "cursor-pointer"
                      }`}
                    >
                      <input
                        type="radio"
                        name="cardType"
                        value="credit"
                        checked={cardType === "credit"}
                        disabled={!customAmount.length}
                        onChange={(e) => setCardType(e.target.value)}
                        className="accent-[#FFB81C]"
                      />
                      <span className="text-white text-sm">Credit Card</span>
                      <img
                        src="https://www.qr.com.qa/assets/images/credit-card.png"
                        className="w-1/3"
                      />
                    </label>

                    <label
                      className={`flex items-center gap-2 border-2 rounded-lg p-3 transition ${
                        cardType === "debit"
                          ? "border-[#FFB81C] bg-[#FFB81C]/10"
                          : "border-white "
                      } ${
                        !customAmount.length
                          ? "opacity-50 cursor-not-allowed"
                          : "cursor-pointer"
                      }`}
                    >
                      <input
                        type="radio"
                        name="cardType"
                        value="debit"
                        checked={cardType === "debit"}
                        disabled={!customAmount.length}
                        onChange={(e) => setCardType(e.target.value)}
                        className="accent-[#FFB81C]"
                      />
                      <span className="text-white text-sm">Debit Card</span>
                      <img
                        src="https://www.qr.com.qa/assets/images/debit-card.png"
                        className="w-1/4"
                      />
                    </label>
                  </div>
                </fieldset>
              </div>

              {/* Terms and Conditions */}
              <div
                className={`flex items-start gap-x-1 ${!cardType ? "opacity-50" : ""}`}
              >
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={agreeTerms}
                  disabled={!cardType}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 accent-[#FFB81C] disabled:cursor-not-allowed"
                />
                <label
                  htmlFor="agreeTerms"
                  className={`ml-2 text-white text-sm ${
                    !cardType ? "cursor-not-allowed" : ""
                  }`}
                >
                  {t("topUp.agreeTerms")}{" "}
                  <span className="text-red-600">{t("topUp.required")}</span>
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="submit"
                  disabled={
                    !cardNumber.length ||
                    !cardExt.length ||
                    !email.length ||
                    !customAmount.length ||
                    !cardType ||
                    !agreeTerms
                  }
                  className="px-6 py-2.5 bg-[#FFB81C] text-black font-semibold rounded hover:bg-[#E5A319] transition text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t("topUp.submit")}
                </button>
                <button
                  type="button"
                  className="px-6 py-2.5 bg-transparent border border-[#FFB81C] text-[#FFB81C] font-semibold rounded hover:bg-[#FFB81C] hover:text-black transition text-sm"
                >
                  {t("topUp.cancel")}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUpPage;
