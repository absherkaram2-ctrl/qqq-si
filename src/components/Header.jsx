import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
    localStorage.setItem("language", newLang);
    document.documentElement.dir = newLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLang;
  };

  useEffect(() => {
    const currentLang = i18n.language;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
  }, [i18n.language]);

  return (
    <header className="bg-[#3d45517e] text-white w-full">
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-3">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Link to="/" className="block">
              <img
                src="https://www.qr.com.qa/cms/sites/default/files/2024-02/qrail-logo.png"
                alt="Qatar Rail, Home Page"
                className="h-10 md:h-12 w-auto p-1"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Accessibility Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-2 hover:opacity-80">
                <img src="https://www.qr.com.qa/assets/images/icon-accessibility.svg" />
              </button>
            </div>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="hover:opacity-80 rounded border px-2 py-1"
            >
              {t("header.language")}
            </button>

            {/* Login and Register Buttons */}
            <div className="flex items-center space-x-2">
              <a
                href="#"
                className="px-4 py-2 bg-[#FFB81C] text-black font-semibold rounded hover:bg-[#E5A319] transition"
              >
                {t("header.login")}
              </a>
              <a
                href="#"
                className="px-4 py-2 bg-[#FFB81C] text-black font-semibold rounded hover:bg-[#E5A319] transition"
              >
                {t("header.register")}
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 md:hidden"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link to="#" className="py-2 hover:text-[#FFB81C]">
                Travel Cards
              </Link>
              <Link to="#" className="py-2 hover:text-[#FFB81C]">
                Travel Information
              </Link>
              <Link to="#" className="py-2 hover:text-[#FFB81C]">
                Help & Contacts
              </Link>
              <Link to="#" className="py-2 hover:text-[#FFB81C]">
                Qatar Rail
              </Link>
              <div className="pt-2 flex gap-2">
                <Link
                  to="#"
                  className="px-4 py-2 bg-[#FFB81C] text-black font-semibold rounded"
                >
                  {t("header.login")}
                </Link>
                <Link
                  to="#"
                  className="px-4 py-2 bg-[#FFB81C] text-black font-semibold rounded"
                >
                  {t("header.register")}
                </Link>
              </div>
              <button
                onClick={toggleLanguage}
                className="py-2 hover:text-[#FFB81C] border border-white rounded px-4"
              >
                {t("header.language")}
              </button>
            </div>
          </div>
        )}

        {/* Main Navigation Menu */}
        <div className="hidden lg:flex items-center justify-end space-x-8 pb-4">
          {/* Travel Cards Dropdown */}
          <div className="relative group">
            <button className="hover:opacity-80 flex items-center space-x-1">
              <span>Travel Cards</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div className="absolute left-0 mt-2 w-56 bg-white text-gray-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Fares and Travel Cards
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Manage Cards
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Top Up
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Promotions
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Licensed Retailers
              </a>
            </div>
          </div>

          {/* Travel Information Dropdown */}
          <div className="relative group">
            <button className="hover:opacity-80 flex items-center space-x-1">
              <span>Travel Information</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div className="absolute left-0 mt-2 w-56 bg-white text-gray-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <a
                href="https://www.qr.com.qa/qrgis/PlanMyJourney/"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Plan My Journey
              </a>
              <a
                href="/metro-link"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                metrolink
              </a>
              <a
                href="/metroexpress"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                metroexpress
              </a>
              <a href="/karwa" className="block px-4 py-2 hover:bg-gray-100">
                Karwa
              </a>
              <a
                href="/retail-facilities"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Retail & Facilities
              </a>
            </div>
          </div>

          {/* Help & Contacts Dropdown */}
          <div className="relative group">
            <button className="hover:opacity-80 flex items-center space-x-1">
              <span>Help & Contacts</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div className="absolute left-0 mt-2 w-56 bg-white text-gray-800 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                FAQs
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Contact Us
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-100">
                Sitemap
              </a>
            </div>
          </div>

          {/* Qatar Rail Link */}
          <a
            href="https://corp.qr.com.qa/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80"
          >
            Qatar Rail
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
