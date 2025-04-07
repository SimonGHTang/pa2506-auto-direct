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
  export default Login;