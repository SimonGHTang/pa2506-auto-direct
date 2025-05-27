import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import getImageUrl from "./getImageUrl";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSlider, setShowSlider] = useState(false); // user slider (desktop)
  const [showMobileMenu, setShowMobileMenu] = useState(false); // mobile menu slider
  const [showAdminSubmenu, setShowAdminSubmenu] = useState(false); // admin submenu (desktop)
  const [showAdminSubmenuMobile, setShowAdminSubmenuMobile] = useState(false); // admin submenu (mobile)

  const navigate = useNavigate();
  const { pathname } = useLocation();  // uesd to rerender nav bar when signed in 

  useEffect(() => {
    setIsLoggedIn(!!Cookies.get("auto-direct-token"));
  }, []);


  // update login state on route change ,so navbar refreshes on login
  useEffect(() => {
    setIsLoggedIn(!!Cookies.get("auto-direct-token"));
  }, [pathname]);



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
	Cookies.remove("auto-direct-token", { path: '' })
	Cookies.remove('auto-direct-userID', { path: '' });
    setIsLoggedIn(false);
    setShowSlider(false);
    setShowMobileMenu(false);
    navigate("/");
  };

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 w-full z-50 bg-white text-black font-semibold  transition-transform duration-300 ${
          show ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="w-full px-4 ">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-5 ">
              <div className="flex items-center space-x-3 hover:bg-gray-200 inline-block rounded transition">
                <a href="/">
                  <img
                    src={getImageUrl("../images/logo.png")}
                    alt="Autos Direct"
                    className="h-8 w-auto"
                  />
                </a>
              </div>

              {/* Desktop Nav */}
              <nav className="hidden md:flex space-x-4  ">
                <a
                  href="/"
                  className="inline-block py-2 px-4 text-black hover:bg-gray-200 rounded transition"
                >
                  Home
                </a>
                <a
                  href="/browse"
                  className="inline-block py-2 px-4 text-black hover:bg-gray-200 rounded transition"
                >
                  Browse Cars
                </a>
                <a
                  href="/contact"
                  className="inline-block py-2 px-4 text-black hover:bg-gray-200 rounded transition"
                >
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
              <button
                onClick={handleUserClick}
                className="focus:outline-none hidden md:block"
              >
                <img
                  src={getImageUrl("../images/avatarHolder.png")}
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
        className={`fixed top-16 right-0 h-full w-64 bg-white border border-gray-300 font-normal z-50 transform transition-transform duration-300 ${
          showSlider ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4  flex justify-between items-center border-b">
          <h3 className="text-lg font-semibold text-gray-800">Welcome</h3>
          <button
            onClick={closeSlider}
            className="text-gray-600 hover:text-gray-900 text-xl"
          >
            &times;
          </button>
        </div>

        <div className=" flex flex-col">
          {!isLoggedIn ? (
            <>
              <button
                onClick={() => {
                  navigate("/login");
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-300 transition text-left px-4"
              >
                Login
              </button>
              <button
                onClick={() => {
                  navigate("/register");
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-300 transition text-left px-4"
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
                  navigate("manage-my-requests"); //this is a regular user page
                  setShowSlider(false);
                }}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Manage My Requests
              </button>
              <button
                onClick={() => setShowAdminSubmenu(!showAdminSubmenu)}
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Admin Options
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out bg-gray-100 ${
                  showAdminSubmenu ? "max-h-[500px]" : "max-h-0"
                }`}
              >
                <div className="pl-8 text-sm text-gray-700">
                  <button
                    onClick={() => navigate("/manage-vehicles")}
                    className="block py-2 hover:underline"
                  >
                    Manage Vehicles
                  </button>
                  <button
                    onClick={() => navigate("/manage-users")}
                    className="block py-2 hover:underline"
                  >
                    Manage Users
                  </button>
                  <button
                    onClick={() => navigate("/manage-manufacturers")}
                    className="block py-2 hover:underline"
                  >
                    Manage Manufacturers
                  </button>
                  <button
                    onClick={() => navigate("/advice-queue")}
                    className="block py-2 hover:underline"
                  >
                    Advice Request Queue
                  </button>
                  <button
                    onClick={() => navigate("/manage-dealerships")}
                    className="block py-2 hover:underline"
                  >
                    Manage Dealerships
                  </button>
                </div>
              </div>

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
          <button
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-600 hover:text-gray-900 text-xl"
          >
            &times;
          </button>
        </div>

        <div className="p-2 flex flex-col">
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
            href="/contact"
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
          >
            Contact Us
          </a>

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
                onClick={() =>
                  setShowAdminSubmenuMobile(!showAdminSubmenuMobile)
                }
                className="text-gray-800 py-4 border-b hover:bg-gray-50 transition text-left px-4"
              >
                Admin Options
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  showAdminSubmenuMobile ? "max-h-[500px]" : "max-h-0"
                }`}
              >
                <div className="pl-8 text-sm text-gray-700">
                  <button
                    onClick={() => navigate("/approve")}
                    className="block py-2 hover:underline"
                  >
                    Manage Vehicles
                  </button>
                  <button
                    onClick={() => navigate("/admin/users")}
                    className="block py-2 hover:underline"
                  >
                    Manage Users
                  </button>
                  <button
                    onClick={() => navigate("/admin/manufacturers")}
                    className="block py-2 hover:underline"
                  >
                    Manage Manufacturers
                  </button>
                  <button
                    onClick={() => navigate("/admin/advice-queue")}
                    className="block py-2 hover:underline"
                  >
                    Advice Request Queue
                  </button>
                  <button
                    onClick={() => navigate("/admin/dealerships")}
                    className="block py-2 hover:underline"
                  >
                    Manage Dealerships
                  </button>
                  <button
                    onClick={() => navigate("/admin/my-requests")}
                    className="block py-2 hover:underline"
                  >
                    Manage My Requests
                  </button>
                </div>
              </div>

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
