import VehicleCategories from "../components/VehicleCategories";

function HomePage() {
  return (
    <div className="pt-20">
      {/* Banner Section */}
      <section className="w-full bg-gradient-to-r from-blue-800 via-blue-600 to-blue-400 text-white py-16 text-center">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white mb-4">
            Welcome to Autos Direct
          </h2>
          <p className="text-lg text-white mb-6">
            Find your perfect car today with vibrant choices and sleek designs.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <input
              type="text"
              placeholder="Search by make, model, or feature..."
              className="w-full sm:flex-1 border border-gray-300 bg-white text-black p-3 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-6 py-3 bg-blue-700 text-white font-semibold rounded-lg hover:bg-blue-800 transition duration-200 shadow">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Vehicle Categories */}
      <VehicleCategories />
    </div>
  );
}

export default HomePage;
