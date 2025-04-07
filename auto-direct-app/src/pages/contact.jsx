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
  export default Contact;