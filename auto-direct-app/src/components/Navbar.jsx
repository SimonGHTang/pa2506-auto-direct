import React, { useState, useEffect } from "react";
import getImageUrl from "./getImageUrl";


// React functional component for the top navigation bar
const Navbar = () => {
  // state to control visibility and track last vertical scoll  
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  //function to toggle navBar visiabilty 
  const controlNavbar = () => {
    if (window.scrollY > lastScrollY) {
      setShow(false); // scrolling down
    } else {
      setShow(true); // scrolling up
    }
    setLastScrollY(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);
  
  return (
    // Sticky header with gradient background
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white shadow-sm transition-transform duration-300 ${
       show ? "translate-y-0" : "-translate-y-full" }`}
    >

      <div className="w-full px-4">
        <div className="flex items-center justify-between h-12">
          {/* Left section: logo and nav links */}
          <div className="flex items-center gap-10">
            {/* Logo and branding */}
            <div className="flex items-center space-x-3">
              <img
                src={getImageUrl("../images/whitelogo.png")}
                alt="Autos Direct"
                className="h-8 w-auto"
              />
            </div>

            {/* Main navigation links */}
            <nav className="hidden md:flex space-x-6">
              <a
                href="/"
                className="hover:underline underline-offset-4 text-white"
              >
                Home
              </a>
              <a
                href="/browse"
                className="hover:underline underline-offset-4 text-white"
              >
                Browse Cars
              </a>
              <a
                href="/add"
                className="hover:underline underline-offset-4 text-white"
              >
                Add Vehicle
              </a>

              <a
                href="/approve"
                className="hover:underline underline-offset-4 text-white"
              >
                Approve Cars
              </a>

              <a
                href="/contact"
                className="hover:underline underline-offset-4 text-white"
              >
                Contact Us
              </a>
              <a
                href="/profile"
                className="hover:underline underline-offset-4 text-white"
              >
                My Profile
              </a>
            </nav>
          </div>

          {/* Authentication buttons on the right */}
          <div className="flex space-x-4 pr-6">
            <a
              href="/login"
              className="bg-white px-4 py-2 rounded-sm text-blue-900 font-semibold hover:bg-blue-100"
            >
              Login
            </a>
            <a
              href="/register"
              className="bg-blue-200 px-4 py-2 rounded-sm text-blue-900 font-semibold hover:bg-blue-300"
            >
              Register
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
