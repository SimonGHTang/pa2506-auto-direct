// Register component: Renders the registration form for new users
function RegisterPage() {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Create an Account
        </h2>

        <form className="space-y-5">
          {/* First Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              First Name
            </label>
            <input
              type="text"
              placeholder="John"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              First Name
            </label>
            <input
              type="text"
              placeholder="Doe"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          

          {/* Email */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Confirm Password
            </label>
            <input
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
              type="text"
              placeholder="04########"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Street Number */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Street Number
            </label>
            <input
              type="text"
              placeholder="222"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Street Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Street Name
            </label>
            <input
              type="text"
              placeholder="Pitt Street"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Suburb */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Suburb
            </label>
            <input
              type="text"
              placeholder="Sydney"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          {/* Postcode */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Postcode
            </label>
            <input
              type="2000"
              placeholder="John Doe"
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
}

export default RegisterPage;
