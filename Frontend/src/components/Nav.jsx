import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

import {
  Bars3Icon,
  XMarkIcon,
  UserIcon,
  ShoppingCartIcon,
} from "@heroicons/react/24/outline";
import { userDataContext } from "../context/UserContext";
import { authDataContext } from "../context/ContextApi";
import axios from "axios";
import { StoreContext } from "../context/StoreContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { getCurrentUser, userData } = useContext(userDataContext);
  const { url } = useContext(authDataContext);
  const dropdownRef = useRef(null);
  const { getTotalCartAmount } = useContext(StoreContext);

  // close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await axios.get(url + "/api/auth/logout", { withCredentials: true });
      getCurrentUser();
    } catch (error) {
      console.log(error);
    }
    setShowProfile(false);
  };

  const navItems = ["Home", "Collections", "Contact", "About"];

  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-white relative z-20">
      {/* Logo */}
      <div className="cursor-pointer" onClick={() => navigate("/")}>
        <img src={logo} alt="FitNest Logo" className="h-11 w-auto" />
      </div>

      {/* Desktop Nav */}
      <ul className="hidden md:flex items-center gap-6 font-semibold font-[Archivo] text-lg">
        {navItems.map((item) => (
          <Link
            key={item}
            to="/"
            onClick={() => navigate("/")}
            className={`${
              location.pathname === "/" && item === "Home"
                ? "text-black border-b-2 border-black pb-1"
                : "text-black hover:text-gray-500"
            }`}
          >
            {item}
          </Link>
        ))}
      </ul>

      {/* Right Section */}
      <div className="flex items-center gap-5 relative">
        {/* Cart */}
        <div className="relative cursor-pointer">
          <ShoppingCartIcon
            className="h-7 w-7 text-black"
            onClick={() => {
              navigate("/cart");
            }}
          />
          {getTotalCartAmount() > 0 && (
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={dropdownRef}>
          {!userData ? (
            <UserIcon
              className="h-7 w-7 text-black cursor-pointer hover:text-gray-500 transition"
              onClick={() => setShowProfile(!showProfile)}
            />
          ) : (
            <div
              className="w-8 h-8 bg-black text-white rounded-full text-xl flex items-center justify-center cursor-pointer hover:opacity-90"
              onClick={() => setShowProfile(!showProfile)}
            >
              {userData?.name?.slice(0, 1) || "U"}
            </div>
          )}

          {showProfile && (
            <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-lg shadow-lg flex flex-col py-2 animate-slideDown">
              {!userData ? (
                <button
                  className="px-4 py-2 text-sm text-black hover:bg-gray-100 hover:text-gray-600 text-left"
                  onClick={() => navigate("/login")}
                >
                  Log In
                </button>
              ) : (
                <>
                  <button
                    className="px-4 py-2 text-sm text-black hover:bg-gray-100 hover:text-gray-600 text-left"
                    onClick={() => navigate("/profile")}
                  >
                    Profile
                  </button>
                  <button
                    className="px-4 py-2 text-sm text-black hover:bg-gray-100 hover:text-gray-600 text-left"
                    onClick={() => navigate("/orders")}
                  >
                    Orders
                  </button>
                  <button
                    className="px-4 py-2 text-sm text-black hover:bg-gray-100 hover:text-gray-600 text-left"
                    onClick={handleLogout}
                  >
                    Log Out
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          {menuOpen ? (
            <XMarkIcon
              className="h-7 w-7 text-black cursor-pointer"
              onClick={() => setMenuOpen(false)}
            />
          ) : (
            <Bars3Icon
              className="h-7 w-7 text-black cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <ul
        className={`flex flex-col items-center gap-4 absolute top-16 left-0 w-full bg-white shadow-md py-6 font-semibold font-[Archivo] md:hidden transition-all duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        {navItems.map((item) => (
          <Link
            key={item}
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`${
              location.pathname === "/" && item === "Home"
                ? "text-black border-b-2 border-black text-xl"
                : "text-black hover:text-gray-500 text-xl"
            }`}
          >
            {item}
          </Link>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
