// Login component: Renders the login form for user authentication
import React, { useState } from 'react';

function Login() {
	const [formData, setFormData] = useState({
		emailAddress: '',
		password: ''
	  });
	
	  // handleChange will get the form data and plug it into JSON above
	  const handleChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	  };
	
	  // handleSubmit that handles clicking Register and passing to the API
	  const handleSubmit = async (e) => {
		e.preventDefault();
	
		try {
		  const response = await fetch('http://localhost:3000/user/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(formData),
		  });
	
		  const result = await response.json();
		  console.log('Server response:', result);
		} catch (error) {
		  console.error('Error submitting form:', error);
		}
	  };
  return (
    <div className="min-h-screen pt-24 px-4 bg-white">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Login to Your Account
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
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

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded font-semibold hover:bg-blue-800 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
