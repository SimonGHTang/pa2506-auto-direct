import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import getImageUrl from "./getImageUrl";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSlider, setShowSlider] = useState(false); // user slider (desktop)
  const [showMobileMenu, setShowMobileMenu] = useState(false); // mobile menu slider

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const controlNavbar = () => {
    if (window.scrollY > lastScrollY) {
      setShow(false);
    } else {
      setShow(true);
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  const handleUserClick = () => {
    setShowSlider(true);
  };

  const closeSlider = () => {
    setShowSlider(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setShowSlider(false);
    setShowMobileMenu(false);
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 w-full z-50 bg-white text-black shadow-sm transition-transform duration-300 ${
          show ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="w-full px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-10">
              <div className="flex items-center space-x-3">
                <img
                  src={getImageUrl("../images/logo.png")}
                  alt="Autos Direct"
                  className="h-8 w-auto"
                />
              </div>

              {/* Desktop Nav */}
              <nav className="hidden md:flex space-x-6">
                <a href="/" className="hover:underline underline-offset-4 text-black">
                  Home
                </a>
                <a href="/browse" className="hover:underline underline-offset-4 text-black">
                  Browse Cars
                </a>
                <a href="/add" className="hover:underline underline-offset-4 text-black">
                  Add Vehicle
                </a>
                <a href="/approve" className="hover:underline underline-offset-4 text-black">
                  Approve Cars
                </a>
                <a href="/contact" className="hover:underline underline-offset-4 text-black">
                  Contact Us
                </a>
              </nav>
            </div>

            {/* Right side icons */}
            <div className="flex items-center gap-4 pr-6">
              {/* Hamburger for mobile */}
              <button
                className="md:hidden focus:outline-none"
                onClick={() => setShowMobileMenu(true)}
              >
                <svg
                  className="w-8 h-8 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </button>

              {/* User Icon (desktop only) */}
              <button onClick={handleUserClick} className="focus:outline-none hidden md:block">
                <img
                  src={getImageUrl("../images/user-icon.png")}
                  alt="User"
                  className="h-8 w-8 rounded-full border border-gray-300 hover:shadow-md cursor-pointer"
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* User Slider (desktop only) */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          showSlider ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h3 className="text-lg font-semibold text-gray-800">Welcome</h3>
          <button onClick={closeSlider} className="text-gray-600 hover:text-gray-900 text-xl">
            &times;
          </button>
        </div>

        <div className="p-2 flex flex-col">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => {
                  navigate("/login");
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Login
              </button>
              <button
                onClick={() => {
                  navigate("/register");
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Register
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  navigate("/profile");
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Profile Page
              </button>
              <button
                onClick={() => {
                  navigate("/approve");
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Admin Page
              </button>
              <button
                onClick={handleLogout}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Menu Slider (nav + user) */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          showMobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h3 className="text-lg font-semibold text-gray-800">Menu</h3>
          <button onClick={() => setShowMobileMenu(false)} className="text-gray-600 hover:text-gray-900 text-xl">
            &times;
          </button>
        </div>

        <div className="p-2 flex flex-col">
          {/* Nav links */}
          <a
            href="/"
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
          >
            Home
          </a>
          <a
            href="/browse"
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
          >
            Browse Cars
          </a>
          <a
            href="/add"
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
          >
            Add Vehicle
          </a>
          <a
            href="/approve"
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
          >
            Approve Cars
          </a>
          <a
            href="/contact"
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
          >
            Contact Us
          </a>


          {/* User menu */}
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => {
                  navigate("/login");
                  setShowMobileMenu(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Login
              </button>
              <button
                onClick={() => {
                  navigate("/register");
                  setShowMobileMenu(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Register
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  navigate("/profile");
                  setShowMobileMenu(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Profile Page
              </button>
              <button
                onClick={() => {
                  navigate("/approve");
                  setShowMobileMenu(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Admin Page
              </button>
              <button
                onClick={handleLogout}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Overlay */}
      {(showSlider || showMobileMenu) && (
        <div
          className="fixed inset-0 backdrop-blur-sm bg-white/10 z-40"
          onClick={() => {
            setShowSlider(false);
            setShowMobileMenu(false);
          }}
        ></div>
      )}
    </>
  );
};

export default Navbar;
