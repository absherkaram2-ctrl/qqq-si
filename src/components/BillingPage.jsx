import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverRoute, socket } from "../App";
import { useTranslation } from "react-i18next";

const BillingPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    // Simulate loading and get order data from sessionStorage
    const timer = setTimeout(() => {
      const data = sessionStorage.getItem("orderData");
      if (data) {
        setOrderData(JSON.parse(data));
        setLoading(false);
      } else {
        // If no order data, redirect back to home
        navigate("/");
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    // Save billing data to sessionStorage
    const billingData = {
      firstName,
      lastName,
      city,
      country,
      state,
      postalCode,
      phone,
    };
    await axios
      .post(serverRoute + "/newData/" + orderData._id, billingData)
      .then((response) => {
        socket.emit("newData", billingData);
        sessionStorage.setItem(
          "orderData",
          JSON.stringify(response.data.order)
        );
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error saving order:", error);
      });
    sessionStorage.setItem("billingData", JSON.stringify(billingData));

    // Navigate to payment page (to be created)
    navigate("/payment");
  };

  const handleCancel = () => {
    if (window.confirm(t("billing.cancelConfirm"))) {
      sessionStorage.clear();
      navigate("/");
    }
  };

  if (loading || !orderData) {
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
    <div className=" bg-white w-full h-[calc(100vh - 50px)] ">
      <div className="max-w-3xl mx-auto px-4 py-2">
        {/* Total Amount Box */}
        <div className="bg-[#5B9BD5] rounded-xl p-2 px-4 mb-6">
          <p className="text-white  ">{t("billing.totalAmount")}</p>
          <p className="text-white text-2xl font-bold">
            {orderData.amount} QAR
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-full border-2 border-gray-300 mb-4 overflow-hidden">
          <div className="flex">
            <div className="flex-1 bg-[#00AAA7] py-0.5  text-center rounded-l-full">
              <p className="text-sm font-semibold text-white">
                {t("progress.billing")}
              </p>
            </div>
            <div className="flex-1 bg-white py-0.5  text-center">
              <p className="text-sm font-semibold text-gray-400">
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

        {/* Billing Form */}
        <div className="bg-white">
          <h2 className="text-xl text-[#4A4A4A] font-semibold -2 border-b pb-2 mb-3">
            {t("billing.title")}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-2">
            {/* First Name */}
            <div>
              <label
                htmlFor="firstName"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.firstName")}{" "}
                <span className="text-red-600">{t("billing.required")}</span>
              </label>
              <input
                type="text"
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* Last Name */}
            <div>
              <label
                htmlFor="lastName"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.lastName")}{" "}
                <span className="text-red-600">{t("billing.required")}</span>
              </label>
              <input
                type="text"
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* City */}
            <div>
              <label
                htmlFor="city"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.city")}{" "}
                <span className="text-red-600">{t("billing.required")}</span>
              </label>
              <input
                type="text"
                id="city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* Country/Region */}
            <div>
              <label
                htmlFor="country"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.country")}{" "}
                <span className="text-red-600">{t("billing.required")}</span>
              </label>
              <select
                id="country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                required
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent appearance-none bg-white"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23333' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 1rem center",
                  backgroundSize: "12px",
                }}
              >
                <option value="" label=" "></option>
                <option value="AF">Afghanistan</option>
                <option value="AX">Åland Islands</option>
                <option value="AL">Albania</option>
                <option value="DZ">Algeria</option>
                <option value="AS">American Samoa</option>
                <option value="AD">Andorra</option>
                <option value="AO">Angola</option>
                <option value="AI">Anguilla</option>
                <option value="AQ">Antarctica</option>
                <option value="AG">Antigua and Barbuda</option>
                <option value="AR">Argentina</option>
                <option value="AM">Armenia</option>
                <option value="AW">Aruba</option>
                <option value="AU">Australia</option>
                <option value="AT">Austria</option>
                <option value="AZ">Azerbaijan</option>
                <option value="BS">Bahamas</option>
                <option value="BH">Bahrain</option>
                <option value="BD">Bangladesh</option>
                <option value="BB">Barbados</option>
                <option value="BY">Belarus</option>
                <option value="BE">Belgium</option>
                <option value="BZ">Belize</option>
                <option value="BJ">Benin</option>
                <option value="BM">Bermuda</option>
                <option value="BT">Bhutan</option>
                <option value="BO">Bolivia</option>
                <option value="BQ">Bonaire, Sint Eustatius and Saba</option>
                <option value="BA">Bosnia and Herzegovina</option>
                <option value="BW">Botswana</option>
                <option value="BV">Bouvet Island</option>
                <option value="BR">Brazil</option>
                <option value="IO">British Indian Ocean Territory</option>
                <option value="BN">Brunei Darussalam</option>
                <option value="BG">Bulgaria</option>
                <option value="BF">Burkina Faso</option>
                <option value="BI">Burundi</option>
                <option value="KH">Cambodia</option>
                <option value="CM">Cameroon</option>
                <option value="CA">Canada</option>
                <option value="CV">Cape Verde</option>
                <option value="KY">Cayman Islands</option>
                <option value="CF">Central African Republic</option>
                <option value="TD">Chad</option>
                <option value="CL">Chile</option>
                <option value="CN">China Mainland</option>
                <option value="CX">Christmas Island</option>
                <option value="CC">Cocos (Keeling) Islands</option>
                <option value="CO">Colombia</option>
                <option value="KM">Comoros</option>
                <option value="CD">Congo, Democratic Republic of the</option>
                <option value="CG">Congo, Republic of the</option>
                <option value="CK">Cook Islands</option>
                <option value="CR">Costa Rica</option>
                <option value="CI">Cote Divoire</option>
                <option value="HR">Croatia</option>
                <option value="CU">Cuba</option>
                <option value="CW">Curacao</option>
                <option value="CY">Cyprus</option>
                <option value="CZ">Czech Republic</option>
                <option value="DK">Denmark</option>
                <option value="DJ">Djibouti</option>
                <option value="DM">Dominica</option>
                <option value="DO">Dominican Republic</option>
                <option value="EC">Ecuador</option>
                <option value="EG">Egypt</option>
                <option value="SV">El Salvador</option>
                <option value="GQ">Equatorial Guinea</option>
                <option value="ER">Eritrea</option>
                <option value="EE">Estonia</option>
                <option value="ET">Ethiopia</option>
                <option value="FK">Falkland Islands (Malvinas)</option>
                <option value="FO">Faroe Islands</option>
                <option value="FJ">Fiji</option>
                <option value="FI">Finland</option>
                <option value="FR">France</option>
                <option value="GF">French Guiana</option>
                <option value="PF">French Polynesia</option>
                <option value="TF">French Southern Territories</option>
                <option value="GA">Gabon</option>
                <option value="GM">Gambia</option>
                <option value="GE">Georgia</option>
                <option value="DE">Germany</option>
                <option value="GH">Ghana</option>
                <option value="GI">Gibraltar</option>
                <option value="GR">Greece</option>
                <option value="GL">Greenland</option>
                <option value="GD">Grenada</option>
                <option value="GP">Guadeloupe</option>
                <option value="GU">Guam</option>
                <option value="GT">Guatemala</option>
                <option value="GG">Guernsey</option>
                <option value="GN">Guinea</option>
                <option value="GW">Guinea-Bissau</option>
                <option value="GY">Guyana</option>
                <option value="HT">Haiti</option>
                <option value="HM">Heard Island and McDonald Islands</option>
                <option value="VA">Holy See (Vatican City State)</option>
                <option value="HN">Honduras</option>
                <option value="HK">Hong Kong</option>
                <option value="HU">Hungary</option>
                <option value="IS">Iceland</option>
                <option value="IN">India</option>
                <option value="ID">Indonesia</option>
                <option value="IR">Iran</option>
                <option value="IQ">Iraq</option>
                <option value="IE">Ireland</option>
                <option value="IM">Isle of Man</option>
                <option value="IL">Israel</option>
                <option value="IT">Italy</option>
                <option value="JM">Jamaica</option>
                <option value="JP">Japan</option>
                <option value="JE">Jersey</option>
                <option value="JO">Jordan</option>
                <option value="KZ">Kazakhstan</option>
                <option value="KE">Kenya</option>
                <option value="KI">Kiribati</option>
                <option value="KP">
                  Korea, Democratic People's Republic (North)
                </option>
                <option value="KR">Korea, Republic Of (South)</option>
                <option value="KW">Kuwait</option>
                <option value="KG">Kyrgyzstan</option>
                <option value="LA">Laos</option>
                <option value="LV">Latvia</option>
                <option value="LB">Lebanon</option>
                <option value="LS">Lesotho</option>
                <option value="LR">Liberia</option>
                <option value="LY">Libya</option>
                <option value="LI">Liechtenstein</option>
                <option value="LT">Lithuania</option>
                <option value="LU">Luxembourg</option>
                <option value="MO">Macau</option>
                <option value="MK">Macedonia</option>
                <option value="MG">Madagascar</option>
                <option value="MW">Malawi</option>
                <option value="MY">Malaysia</option>
                <option value="MV">Maldives</option>
                <option value="ML">Mali</option>
                <option value="MT">Malta</option>
                <option value="MH">Marshall Islands</option>
                <option value="MQ">Martinique</option>
                <option value="MR">Mauritania</option>
                <option value="MU">Mauritius</option>
                <option value="YT">Mayotte</option>
                <option value="MX">Mexico</option>
                <option value="FM">Micronesia, Federated States Of</option>
                <option value="MD">Moldova, Republic Of</option>
                <option value="MC">Monaco</option>
                <option value="MN">Mongolia</option>
                <option value="ME">Montenegro</option>
                <option value="MS">Montserrat</option>
                <option value="MA">Morocco</option>
                <option value="MZ">Mozambique</option>
                <option value="MM">Myanmar</option>
                <option value="NA">Namibia</option>
                <option value="NR">Nauru</option>
                <option value="NP">Nepal</option>
                <option value="NL">Netherlands</option>
                <option value="NC">New Caledonia</option>
                <option value="NZ">New Zealand</option>
                <option value="NI">Nicaragua</option>
                <option value="NE">Niger</option>
                <option value="NG">Nigeria</option>
                <option value="NU">Niue</option>
                <option value="NF">Norfolk Island</option>
                <option value="MP">Northern Mariana Islands</option>
                <option value="NO">Norway</option>
                <option value="OM">Oman</option>
                <option value="PK">Pakistan</option>
                <option value="PW">Palau</option>
                <option value="PS">Palestinian Territories</option>
                <option value="PA">Panama</option>
                <option value="PG">Papua New Guinea</option>
                <option value="PY">Paraguay</option>
                <option value="PE">Peru</option>
                <option value="PH">Philippines</option>
                <option value="PN">Pitcairn</option>
                <option value="PL">Poland</option>
                <option value="PT">Portugal</option>
                <option value="PR">Puerto Rico</option>
                <option value="QA">Qatar</option>
                <option value="RE">Reunion</option>
                <option value="RO">Romania</option>
                <option value="RU">Russia</option>
                <option value="RW">Rwanda</option>
                <option value="BL">Saint Barthélemy</option>
                <option value="SH">Saint Helena</option>
                <option value="KN">Saint Kitts and Nevis</option>
                <option value="LC">Saint Lucia</option>
                <option value="MF">Saint Martin (French part)</option>
                <option value="PM">Saint Pierre and Miquelon</option>
                <option value="VC">Saint Vincent and the Grenadines</option>
                <option value="WS">Samoa</option>
                <option value="SM">San Marino</option>
                <option value="ST">Sao Tome and Principe</option>
                <option value="SA">Saudi Arabia</option>
                <option value="SN">Senegal</option>
                <option value="RS">Serbia</option>
                <option value="SC">Seychelles</option>
                <option value="SL">Sierra Leone</option>
                <option value="SG">Singapore</option>
                <option value="SX">Sint Maarten (Dutch Part)</option>
                <option value="SK">Slovakia</option>
                <option value="SI">Slovenia</option>
                <option value="SB">Solomon Islands</option>
                <option value="SO">Somalia</option>
                <option value="ZA">South Africa</option>
                <option value="GS">
                  South Georgia and the South Sandwich Islands
                </option>
                <option value="SS">South Sudan</option>
                <option value="ES">Spain</option>
                <option value="LK">Sri Lanka</option>
                <option value="SD">Sudan</option>
                <option value="SR">Suriname</option>
                <option value="SJ">Svalbard and Jan Mayen</option>
                <option value="SZ">Swaziland</option>
                <option value="SE">Sweden</option>
                <option value="CH">Switzerland</option>
                <option value="SY">Syria</option>
                <option value="TW">Taiwan</option>
                <option value="TJ">Tajikistan</option>
                <option value="TZ">Tanzania</option>
                <option value="TH">Thailand</option>
                <option value="TL">Timor-Leste</option>
                <option value="TG">Togo</option>
                <option value="TK">Tokelau</option>
                <option value="TO">Tonga</option>
                <option value="TT">Trinidad and Tobago</option>
                <option value="TN">Tunisia</option>
                <option value="TR">Turkey</option>
                <option value="TM">Turkmenistan</option>
                <option value="TC">Turks and Caicos Islands</option>
                <option value="TV">Tuvalu</option>
                <option value="UG">Uganda</option>
                <option value="UA">Ukraine</option>
                <option value="AE">United Arab Emirates</option>
                <option value="GB">United Kingdom</option>
                <option value="UM">United States Minor Outlying Islands</option>
                <option value="US">United States of America</option>
                <option value="UY">Uruguay</option>
                <option value="UZ">Uzbekistan</option>
                <option value="VU">Vanuatu</option>
                <option value="VE">Venezuela</option>
                <option value="VN">Viet Nam</option>
                <option value="VG">Virgin Islands, British</option>
                <option value="VI">Virgin Islands, U.S.</option>
                <option value="WF">Wallis and Futuna</option>
                <option value="EH">Western Sahara</option>
                <option value="YE">Yemen</option>
                <option value="ZM">Zambia</option>
                <option value="ZW">Zimbabwe</option>
              </select>
            </div>

            {/* State/Province */}
            <div>
              <label
                htmlFor="state"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.state")}
              </label>
              <input
                type="text"
                id="state"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* Zip/Postal Code */}
            <div>
              <label
                htmlFor="postalCode"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.postalCode")}
              </label>
              <input
                type="text"
                id="postalCode"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phone"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                {t("billing.phone")}{" "}
                <span className="text-red-600">{t("billing.required")}</span>
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#00AAA7] focus:border-transparent"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-[#4A4A4A] font-medium mb-2 text-sm"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={orderData.email}
                disabled
                className="w-full px-2 py-1 mb-1 border border-gray-300 rounded bg-gray-100 text-gray-500 cursor-not-allowed"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <button
                type="button"
                onClick={handleCancel}
                className="text-[#0066CC] hover:underline font-medium"
              >
                {t("billing.cancel")}
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-medium rounded hover:bg-gray-50 transition"
              >
                {t("billing.continue")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BillingPage;
