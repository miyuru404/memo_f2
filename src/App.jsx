import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import OtpVerification from "./components/OTPVerification";
import ForgetPassword from "./components/ForgetPassword";
import MyMemo from "./components/Mymemo";
import MyActions from "./components/MyActions";
import Forwarded from "./components/Forwarded";
import UserProfile from "./components/UserProfile";
import SignatureComponent from "./components/SignatureComponent"; // Move to components folder
import CreateMemo from "./components/CreateMemo";

const App = () => {
  return (
    <Router>
      <div className="w-full overflow-hidden">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header />
                <About />
                <Projects />
                <Footer />
              </>
            }
          />

          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/otp-verification" element={<OtpVerification />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="/new-memo" element={<CreateMemo />} />
          <Route path="/my-memo" element={<MyMemo />} />
          <Route path="/my-actions" element={<MyActions />} />
          <Route path="/forwarded-memo" element={<Forwarded />} />
          <Route path="/user-profile" element={<UserProfile />} />
          <Route
            path="/projects"
            element={
              <>
                <Projects />
                <Footer />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <About />
                <Footer />
              </>
            }
          />

          {/* ✅ Route for SignatureComponent */}
          <Route path="/signature" element={<SignatureComponent />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
