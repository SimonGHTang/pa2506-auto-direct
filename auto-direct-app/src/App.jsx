// PA2506 Autos Direct Prototype
// This is a React application with Tailwind CSS that serves as a prototype for an online car dealership platform.

import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import BrowsePage from "./pages/browse-page";
import CarDetailPage from "./pages/car-detail-page";
import ContactPage from "./pages/contact-page";
import LoginPage from "./pages/login-page";
import RegisterPage from "./pages/register-page";
import HomePage from "./pages/home-page";
import ProfilePage from "./pages/profile-page";
import PrivacyPolicyPage from "./pages/privacy-policy-page";
import GlossaryPage from "./pages/glossary-page";

import AddVehiclePage from "./pages/add-vehicle-page";
import ApproveVehiclesPage from "./pages/approve-vehicles-page";
import BookingTestDrive from "./pages/booking-test-drive";

import DbConnectionTestPage from "./pages/db-connection-test-page"; // to be deleted before handover


// Main App component: Sets up routing and page layout structure
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans">
        {/* Persistent Navigation Bar */}
        <Navbar />

        {/* Routing Logic */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/car/:id" element={<CarDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="/add" element={<AddVehiclePage />} />
          <Route path="/approve" element={<ApproveVehiclesPage />} />
          <Route path="/testDrive" element={<BookingTestDrive />} />
          {/* Below route is just for testing db - delete before handover */}
          <Route path="/db-connection-test" element={<DbConnectionTestPage />} />


          {/* Placeholder Routes (for admin/manufacturer functionality) add or remove as needed */}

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

        {/* Footer */}
        <footer className="mt-16 py-6 text-center text-gray-600 text-sm font-sans">
          &copy; {new Date().getFullYear()} Autos Direct. All rights reserved. |
          <a href="/contact" className="text-blue-700 hover:underline">
            Contact
          </a>{" "}
          |
          <a href="/privacy-policy" className="text-blue-700 hover:underline">
            Privacy Policy
          </a>{" "}
          |
          <a href="/glossary" className="text-blue-700 hover:underline">
            Glossary
          </a>
        </footer>
      </div>
    </Router>
  );
}

// Simple placeholder component for pages not yet implemented
function Placeholder({ text }) {
  return <div className="p-8 text-center text-gray-600 font-sans">{text}</div>;
}

export default App;
