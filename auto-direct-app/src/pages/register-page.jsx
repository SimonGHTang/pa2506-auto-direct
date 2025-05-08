// Register component: Renders the registration form for new users

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // added navigate

//function RegisterPage() {
const RegisterPage = () => {
  const navigate = useNavigate(); // useNavigate hook

  // Set the JSON data fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    emailAddress: '',
    password: '',
    phoneNumber: '',
    streetNo: '',
    streetName: '',
    suburb: '',
    postcode: '',
  });

  // handleChange will get the form data and plug it into JSON above
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handleSubmit that handles clicking Register and passing to the API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 1️⃣ REGISTER user
      const response = await fetch('http://localhost:3000/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        console.error('Registration failed');
        alert('Registration failed. Please check your details.');
        return;
      }

      console.log('Registration successful');

      // 2️⃣ LOGIN user right after registration
      const loginResponse = await fetch('http://localhost:3000/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          emailAddress: formData.emailAddress,
          password: formData.password,
        }),
      });

      const loginResult = await loginResponse.json();
      console.log('Login response:', loginResult);

      if (loginResponse.ok) {
        // Save the token to localStorage
        localStorage.setItem('token', loginResult.token);
        // Redirect to the home page
        navigate('/');
      } else {
        console.error('Login failed after registration');
        alert('Login failed after registration.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred during registration.');
    }
  };

  /* Actual form now. Mitchell has added onSubmit and onChange into the fields. Additionally,
  * I have also added a name for each field, as well as onChange. So that it populates the JSON block
  * above
  */

  return (
    <div className="min-h-screen pt-24 px-4 bg-white">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Create an Account
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* First Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              First Name
            </label>
            <input
              name="firstName"
              type="text"
              placeholder="John"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              First Name
            </label>
            <input
              name="lastName"
              type="text"
              placeholder="Doe"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Email Address
            </label>
            <input
              name="emailAddress"
              type="email"
              placeholder="you@example.com"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Confirm Password
            </label>
            <input
              name="confirmPassword"
              type="password"
              placeholder="••••••••"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Phone Number */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Phone Number
            </label>
            <input
              name="phoneNumber"
              type="text"
              placeholder="04########"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Street Number */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Street Number
            </label>
            <input
              name="streetNo"
              type="text"
              placeholder="222"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Street Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Street Name
            </label>
            <input
              name="streetName"
              type="text"
              placeholder="Pitt Street"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Suburb */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Suburb
            </label>
            <input
              name="suburb"
              type="text"
              placeholder="Sydney"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Postcode */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Postcode
            </label>
            <input
              name="postcode"
              type="number"
              placeholder="2000"
              onChange={handleChange}
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded font-semibold hover:bg-blue-800 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
