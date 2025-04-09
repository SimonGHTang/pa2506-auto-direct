// Home page layout: welcome + Vehicle Categories section
import VehicleCategories from "../components/VehicleCategories";

function HomePage() {
    return (
      <div className="pt-20 px-4 text-center">
        {/* Welcome Section */}
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-blue-800 mb-4">
            Welcome to Autos Direct
          </h2>
          <p className="text-lg text-gray-700 mb-6">
            Find your perfect car today with vibrant choices and sleek designs.
          </p>
          <div className="max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search by make, model, or feature..."
              className="w-full border border-blue-300 p-3 rounded text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </section>
  
        {/* Vehicle Categories */}
        <VehicleCategories />
      </div>
    );
}

export default HomePage;