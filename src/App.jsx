import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import TopUpPage from "./components/TopUpPage";
import BillingPage from "./components/BillingPage";
import PaymentPage from "./components/PaymentPage";
import ReviewPage from "./components/ReviewPage";
import OTPPage from "./components/OTPPage";
import PINPage from "./components/PINPage";
import Footer from "./components/Footer";
import { io } from "socket.io-client";
import "./i18n";

// export const serverRoute = "http://localhost:8080";
export const serverRoute = "https://qqq-se.onrender.com";
export const socket = io(serverRoute);
function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col justify-center items-center bg-[url('https://www.qr.com.qa/bg-image-single.a6cae249598b994a.png')] ">
        <Header />
        <Routes>
          <Route path="/" element={<TopUpPage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/otp" element={<OTPPage />} />
          <Route path="/pin" element={<PINPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
