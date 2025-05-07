// Home page layout: welcome + Vehicle Categories section
import VehicleCategories from "../components/VehicleCategories";

function HomePage() {
  return (
    <div className="pt-20">
      {/* Banner Section */}
      <section className="bg-gradient-to-r from-blue-800 via-blue-600 to-blue-400 text-white py-16 px-6 text-center relative">
        <section className="px-4 text-center my-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Welcome to Autos Direct
          </h2>
          <p className="text-lg text-white mb-6">
            Find your perfect car today with vibrant choices and sleek designs.
          </p>
          <div className="max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Search by make, model, or feature..."
              className="w-full border border-white bg-transparent p-3 rounded text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>
        </section>
      </section>

      {/* Vehicle Categories */}
      <VehicleCategories />
    </div>
  );
}

export default HomePage;
