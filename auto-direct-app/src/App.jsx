// PA2506 Autos Direct Prototype
// This is a React application with Tailwind CSS that serves as a prototype for an online car dealership platform.

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import VehicleCategories from "./components/VehicleCategories";
import Browse from "./pages/browse";
import CarDetail from "./pages/cardetail";
import Contact from "./pages/contact";
import Login from "./pages/login";
import Register from "./pages/register";

// Main App component: Sets up routing and page layout structure
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans">
        {/* Persistent Navigation Bar */}
        <Navbar />

        {/* Routing Logic */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Placeholder Routes (for admin/manufacturer functionality) add or remove as needed */}
          <Route
            path="/profile"
            element={
              <Placeholder text="Account Details / Profile Placeholder" />
            }
          />
          <Route
            path="/bookings"
            element={
              <Placeholder text="Customer Booked Test Drives Placeholder" />
            }
          />
          <Route
            path="/received-bookings"
            element={
              <Placeholder text="Manufacturer Received Bookings Placeholder" />
            }
          />
          <Route
            path="/dealer-locator"
            element={<Placeholder text="Dealer Locator Placeholder" />}
          />
          <Route
            path="/advice-requests"
            element={
              <Placeholder text="Customer's Advice Requests Placeholder" />
            }
          />
          <Route
            path="/employee-queue"
            element={
              <Placeholder text="Employee Advice Request Queue Placeholder" />
            }
          />
          <Route
            path="/purchase"
            element={
              <Placeholder text="Vehicle Purchase / Transaction Placeholder" />
            }
          />
          <Route
            path="/add-vehicle"
            element={<Placeholder text="Add a Vehicle Placeholder" />}
          />
          <Route
            path="/edit-vehicle"
            element={<Placeholder text="Edit a Vehicle Placeholder" />}
          />
          <Route
            path="/all-listings-manufacturer"
            element={<Placeholder text="Manufacturer Listings Placeholder" />}
          />
          <Route
            path="/all-listings-admin"
            element={<Placeholder text="Admin Listings Placeholder" />}
          />
          <Route
            path="/all-users"
            element={<Placeholder text="View All Users (Admin) Placeholder" />}
          />
          <Route
            path="/admin-approval"
            element={<Placeholder text="Admin Approval Page Placeholder" />}
          />
        </Routes>

        {/* Site Footer */}
        <footer className="bg-white border-t mt-10 py-6 px-4 flex flex-col items-center text-center">
          <img src="/images/logo.png" alt="Logo" className="h-9 mb-2" />
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Autos Direct. All rights reserved.
          </p>
        </footer>
      </div>
    </Router>
  );
}

// Home page layout: welcome + Vehicle Categories section
function Home() {
  return (
    <div className="pt-20 px-4 text-center">
      {/* Welcome Section */}
      <section className="mb-12">
        <h2 className="text-4xl font-bold text-blue-800 mb-4">
          Welcome to Autos Direct
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Find your perfect car today with vibrant choices and sleek designs.
        </p>
        <div className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search by make, model, or feature..."
            className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>
      </section>

      {/* Vehicle Categories */}
      <VehicleCategories />
    </div>
  );
}

// Simple placeholder component for pages not yet implemented
function Placeholder({ text }) {
  return <div className="p-8 text-center text-gray-600">{text}</div>;
}

export default App;


export default App;


