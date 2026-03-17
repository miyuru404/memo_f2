import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const location = useLocation(); // Get current location

  // Function to apply an active class to the active link
  const getNavLinkClass = (path) => {
    return location.pathname === path
      ? "border-b-4 border-blue-700" // Modern underline style when active
      : "hover:border-b-4 hover:border-blue-300"; // Hover underline effect for non-active
  };

  return (
    <div className="fixed top-0 left-0 w-full z-20 bg-white bg-opacity-60 shadow-md backdrop-blur-md">
      <div className="relative flex justify-between items-center w-full py-4 px-8 md:px-16 lg:px-24 h-20">
        {/* Left Side: Logo and "MEMO CREATOR" */}
        <div className="flex items-center gap-10">
          <Link to="/">
            <img src="/slt_logo.png" alt="SLT Logo" className="h-16 w-auto" />
          </Link>
          <h1 className="text-lg md:text-2xl font-bold text-blue-900 uppercase tracking-wider">
            MEMO CREATOR
          </h1>
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 text-lg font-semibold">
          <Link
            to="/"
            className={`cursor-pointer text-blue-700 transition duration-300 ${getNavLinkClass(
              "/"
            )}`}
          >
            Home
          </Link>
          <Link
            to="/new-memo"
            className={`cursor-pointer text-blue-700 transition duration-300 ${getNavLinkClass(
              "/new-memo"
            )}`}
          >
            New Memo
          </Link>
          <Link
            to="/my-memo"
            className={`cursor-pointer text-blue-700 transition duration-300 ${getNavLinkClass(
              "/my-memo"
            )}`}
          >
            My Memo
          </Link>
          <Link
            to="/my-actions"
            className={`cursor-pointer text-blue-700 transition duration-300 ${getNavLinkClass(
              "/my-actions"
            )}`}
          >
            My Actions
          </Link>
          <Link
            to="/forwarded-memo"
            className={`cursor-pointer text-blue-700 transition duration-300 ${getNavLinkClass(
              "/forwarded-memo"
            )}`}
          >
            Forwarded Memo
          </Link>
        </ul>

        {/* Login & Sign Up Buttons (Right Side) */}
        <div className="hidden md:flex gap-4">
          <Link
            to="/login"
            className="border-2 border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-4 py-2 rounded-full text-sm transition duration-300"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full text-sm transition duration-300"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden absolute right-6">
          <button
            className="w-8 h-8 text-blue-600"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu (When Open) */}
      {showMobileMenu && (
        <div className="md:hidden fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center text-white">
          <button
            className="absolute top-5 right-5 text-white text-2xl"
            onClick={() => setShowMobileMenu(false)}
          >
            ✕
          </button>
          <ul className="flex flex-col gap-6 text-lg">
            <Link
              to="/"
              className={`cursor-pointer text-white transition duration-300 ${getNavLinkClass(
                "/"
              )}`}
            >
              Home
            </Link>
            <Link
              to="/new-memo"
              className={`cursor-pointer text-white transition duration-300 ${getNavLinkClass(
                "/new-memo"
              )}`}
            >
              New Memo
            </Link>
            <Link
              to="/my-memo"
              className={`cursor-pointer text-white transition duration-300 ${getNavLinkClass(
                "/my-memo"
              )}`}
            >
              My Memo
            </Link>
            <Link
              to="/my-actions"
              className={`cursor-pointer text-white transition duration-300 ${getNavLinkClass(
                "/my-actions"
              )}`}
            >
              My Actions
            </Link>
            <Link
              to="/forwarded-memo"
              className={`cursor-pointer text-white transition duration-300 ${getNavLinkClass(
                "/forwarded-memo"
              )}`}
            >
              Forwarded Memo
            </Link>
            <Link
              to="/login"
              className="cursor-pointer text-white transition duration-300"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="cursor-pointer text-white transition duration-300"
            >
              Sign Up
            </Link>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;
