import getImageUrl from "../components/getImageUrl";
import VehicleCategories from "../components/VehicleCategories";

function HomePage() {
  return (
    <div className="pt-1">
      {/* Banner Section */}
      <section
        className="w-full bg-cover bg-center text-white py-40 text-center"
        style={{
          backgroundImage: `url(${getImageUrl("../images/LEXUSLFA.jpg")})`,
        }}
      >
        <div className="max-w-5xl mx-auto p-6  bg-opacity-40 rounded-lg bg-black/10 "> 
          <h2 className="text-4xl font-bold mb-4 ">Welcome to Autos Direct</h2>
          <p className="text-lg mb-6 ">
            Find your perfect car today with vibrant choices and sleek designs.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <input
              type="text"
              placeholder="Search by make, model, or feature..."
              className="w-full sm:flex-1 border border-gray-300 bg-white text-black p-3 rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-6 py-3 bg-white/90 text-black font-semibold rounded-lg hover:bg-white transition duration-200 ">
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
