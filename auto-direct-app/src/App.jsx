// PA2506 Autos Direct Prototype
// This is a React application with Tailwind CSS that serves as a prototype for an online car dealership platform.

import React from "react";
import { BrowserRouter as Router, Route, Routes, Link, useParams } from "react-router-dom";

const cars = [
  { id: 1, name: "Car 1", price: "$25,000", image: "/images/supercar.png", description: "Fast and Exotic." },
  { id: 2, name: "Car 2", price: "$27,000", image: "/images/sedan.png", description: "Spacious and comfortable for family trips." },
  { id: 3, name: "Car 3", price: "$30,000", image: "/images/suv.png", description: "large and spacious, loaded with comfort." },
  { id: 4, name: "Car 4", price: "$40,000", image: "/images/ev.png", description: "quiet and electric." },
  { id: 5, name: "Car 5", price: "$42,200", image: "/images/ute.png", description: "great for the worksite." },
  { id: 6, name: "Car 6", price: "$52,200", image: "/images/supercar2.png", description: "description." },
  
];

// Main App component: Sets up routing and layout structure
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 font-sans">
        <nav className="bg-white shadow p-6 flex flex-col items-center">
  <img src="/images/logo.png" alt="Logo" className="h-20 mb-2" />
  <div className="flex flex-wrap justify-center gap-6 mt-2">
    <Link to="/" className="text-gray-700 hover:text-purple-500 font-semibold">Home</Link>
    <Link to="/browse" className="text-gray-700 hover:text-purple-500 font-semibold">Browse Cars</Link>
    <Link to="/contact" className="text-gray-700 hover:text-purple-500 font-semibold">Contact</Link>
    <Link to="/login" className="text-gray-700 hover:text-purple-500 font-semibold">Login</Link>
    <Link to="/register" className="text-gray-700 hover:text-purple-500 font-semibold">Register</Link>
    <Link to="/profile" className="text-gray-700 hover:text-purple-500 font-semibold">My Profile</Link>
  </div>
</nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/car/:id" element={<CarDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        
          <Route path="/profile" element={<div className='text-gray-700 hover:text-purple-500 font-semibold ,p-8 text-center'>Account Details / Profile Placeholder</div>} />
          <Route path="/bookings" element={<div className='p-8 text-center'>Customer Booked Test Drives Placeholder</div>} />
          <Route path="/received-bookings" element={<div className='p-8 text-center'>Manufacturer Received Bookings Placeholder</div>} />
          <Route path="/dealer-locator" element={<div className='p-8 text-center'>Dealer Locator Placeholder</div>} />
          <Route path="/advice-requests" element={<div className='p-8 text-center'>Customer's Advice Requests Placeholder</div>} />
          <Route path="/employee-queue" element={<div className='p-8 text-center'>Employee Advice Request Queue Placeholder</div>} />
          <Route path="/purchase" element={<div className='p-8 text-center'>Vehicle Purchase / Transaction Placeholder</div>} />
          <Route path="/add-vehicle" element={<div className='p-8 text-center'>Add a Vehicle Placeholder</div>} />
          <Route path="/edit-vehicle" element={<div className='p-8 text-center'>Edit a Vehicle Placeholder</div>} />
          <Route path="/all-listings-manufacturer" element={<div className='p-8 text-center'>Manufacturer Listings Placeholder</div>} />
          <Route path="/all-listings-admin" element={<div className='p-8 text-center'>Admin Listings Placeholder</div>} />
          <Route path="/all-users" element={<div className='p-8 text-center'>View All Users (Admin) Placeholder</div>} />
          <Route path="/admin-approval" element={<div className='p-8 text-center'>Admin Approval Page Placeholder</div>} />
        </Routes>

         <footer className="bg-white border-t mt-10 py-6 px-4 flex flex-col items-center text-center">
          <img src="/images/logo.png" alt="Logo" className="h-17 mb-2" />
          <p className="text-gray-600 text-sm">&copy; {new Date().getFullYear()} Autos Direct. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}
 //these routes need to be added for admin privs (profile, bookings, etc. been separated for legibility) only reg users can access the home page, browse, contact, login, and register

// Home component: Displays a welcome message, search bar, and quick links
function Home() {
  return (
    <div className="p-8 text-center">
      <h2 className="text-4xl font-bold text-purple-700 mb-4">Welcome to Autos Direct</h2>
      <p className="text-lg text-gray-800 mb-6">Find your perfect car today with vibrant choices and sleek designs.</p>

      <div className="max-w-xl mx-auto mb-6">
        <input
          type="text"
          placeholder="Search by make, model, or feature..."
          className="w-full border border-purple-300 p-3 rounded text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>

      <div className="flex justify-center gap-4 flex-wrap mb-10">
        <Link to="/browse" className="bg-purple-600 text-white px-5 py-3 rounded shadow hover:bg-purple-700 transition">Browse Cars</Link>
        <Link to="/login" className="bg-white border border-purple-600 text-purple-600 px-5 py-3 rounded shadow hover:bg-purple-50 transition">Login</Link>
        <Link to="/register" className="bg-pink-500 text-white px-5 py-3 rounded shadow hover:bg-pink-600 transition">Register</Link>
      </div>

      {/* Carousel of recommended vehicles */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-purple-700 mb-4">Recommended Vehicles</h3>
        <div className="overflow-x-auto whitespace-nowrap">
          <div className="inline-flex gap-4 px-2">

   {/* Loop through each car in the cars array */}
{cars.map(car => (
  // 'Link' navigates to the car's detail page (e.g., /car/1)
  // Tailwind classes style the card with rounded edges, shadows, and hover effects
  <Link
    key={car.id} // React needs a unique key for list items
    to={`/car/${car.id}`} // Destination route for this car
    className="inline-block w-64 bg-white rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition duration-300"
  >
    {/* Display the car image at the top of the card */}
    <img
      src={car.image}
      alt={car.name}
      className="w-full h-40 object-cover rounded-t-lg"
    />
    
    {/* Car info section: name and price */}
    <div className="p-4 text-left">
      <h4 className="text-lg font-semibold text-gray-800">{car.name}</h4>
      <p className="text-pink-600 font-medium">{car.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Browse component: Displays a grid of available cars
// Loop through each car in the cars array
// For each car, generate a clickable card (Link component) that navigates to the car's detail page
// - `to={`/car/${car.id}`}`: creates a dynamic URL like /car/1
// - `key={car.id}`: provides a unique key for React's rendering
// - Styling: Tailwind classes make each card white, rounded, with shadow and hover effects

// Inside each card:
// - <img>: shows the car image, cropped and rounded
// - <h3>: shows the car's name with bold styling
// - <p>: shows the car's price in a highlighted color

function Browse() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-semibold text-purple-700 mb-4">Browse Cars</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {cars.map(car => (
          <Link to={`/car/${car.id}`} key={car.id} className="bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300">
            <img src={car.image} alt={car.name} className="h-40 w-full object-cover rounded-md mb-2" />
            <h3 className="text-xl font-bold text-gray-800">{car.name}</h3>
            <p className="text-pink-600 font-semibold">{car.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

// CarDetail component: Shows detailed view for selected car
function CarDetail() {
  // useParams() retrieves the 'id' from the URL path e.g., /car/1
  const { id } = useParams();
  
  // Find the car in the list that matches the ID
  const car = cars.find(c => c.id === parseInt(id));

  // If no car is found with the given ID, show a message to the user
  if (!car) return <div className="p-8">Car not found.</div>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <img src={car.image} alt={car.name} className="w-full h-64 object-cover rounded-md mb-4" />
      <h2 className="text-3xl font-bold text-purple-700 mb-2">{car.name}</h2>
      <p className="text-lg text-gray-800 mb-2">{car.description}</p>
      <p className="text-2xl text-pink-600 font-semibold">{car.price}</p>
    </div>
  );
}

// Contact component: Contains a form to reach out to the service team
function Contact() {
  return (
    <div className="p-8 max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-purple-700 mb-4">Contact Us</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border border-purple-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <input type="email" placeholder="Email" className="w-full border border-purple-300 p-2 rounded" />
        <textarea placeholder="Your Message" className="w-full border border-purple-300 p-2 rounded" rows="4"></textarea>
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">Send</button>
      </form>
    </div>
  );
}

// Login component: Renders the login form for user authentication
function Login() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-purple-700 mb-4 text-center">Login</h2>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full border border-purple-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <input type="password" placeholder="Password" className="w-full border border-purple-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <button type="submit" className="w-full bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">Login</button>
      </form>
    </div>
  );
}

// Register component: Renders the registration form for new users
function Register() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-pink-600 mb-4 text-center">Register</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full border border-pink-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <input type="email" placeholder="Email" className="w-full border border-pink-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <input type="password" placeholder="Password" className="w-full border border-pink-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <input type="password" placeholder="Confirm Password" className="w-full border border-pink-300 p-2 rounded text-gray-800 placeholder-gray-500" />
        <button type="submit" className="w-full bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600">Register</button>
      </form>
    </div>
  );
}

export default App;


