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
        <div className="max-w-5xl mx-auto p-6 bg-opacity-40 rounded-lg bg-black/10">
          <h2 className="text-4xl font-bold mb-4">Welcome to Autos Direct</h2>
          <p className="text-lg mb-6">
            Find your perfect car today with vibrant choices and sleek designs.
          </p>
        </div>
      </section>
      {/* Search Panel just below banner, with negative margin */}
      <div className="relative z-20 -mt-16 flex justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-wrap md:flex-nowrap gap-4 items-end justify-between w-[80%] max-w-5xl">
          <div className="flex flex-col flex-1 min-w-[130px]">
            <label className="text-black font-medium mb-1">Make</label>
            <select className="border rounded-lg p-2 text-black">
              <option>All makes</option>
            </select>
          </div>
          <div className="flex flex-col flex-1 min-w-[130px]">
            <label className="text-black font-medium mb-1">Model</label>
            <select className="border rounded-lg p-2 text-black">
              <option>All models</option>
            </select>
          </div>
          <div className="flex flex-col flex-1 min-w-[130px]">
            <label className="text-black font-medium mb-1">Body type</label>
            <select className="border rounded-lg p-2 text-black">
              <option>All body types</option>
            </select>
          </div>
          <div className="flex flex-col flex-1 min-w-[130px]">
            <label className="text-black font-medium mb-1">Location</label>
            <select className="border rounded-lg p-2 text-black">
              <option>All states</option>
            </select>
          </div>
          <button className="bg-black hover:bg-gray-700 text-white font-semibold rounded-lg px-8 py-3 transition min-w-[180px]">
            Show cars
          </button>
        </div>
      </div>
      <VehicleCategories />
    </div>
  );
}

export default HomePage;
