// Contact component: Contains a form to reach out to the service team
function Contact() {
  return (
    <div className="min-h-screen pt-24 px-4 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-lg mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-3xl font-bold text-blue-800 mb-6 text-center">
          Contact Us
        </h2>

        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Jane Doe"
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

          {/* Message */}
          <div>
            <label className="block mb-1 text-sm font-medium text-blue-800">
              Your Message
            </label>
            <textarea
              placeholder="How can we help you?"
              rows="4"
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded font-semibold hover:bg-blue-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
