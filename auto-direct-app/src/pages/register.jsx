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
  export default Register;