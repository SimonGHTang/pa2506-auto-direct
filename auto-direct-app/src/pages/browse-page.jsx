import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function BrowsePage() {
  const [cars, setCars] = useState([]);
  const [makeFilter, setMakeFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [transmissionFilter, setTransmissionFilter] = useState("");
  const [bodyTypeFilter, setBodyTypeFilter] = useState("");
  const [fuelFilter, setFuelFilter] = useState("");

  const navigate = useNavigate();

  // Fetch vehicle data from backend
  useEffect(() => {
    fetch("http://localhost:3000/vehicle/browse-all-vehicles")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch vehicles");
        return res.json();
      })
      .then((data) => setCars(data))
      .catch((error) => console.error("Error fetching vehicles:", error));
  }, []);

  // Generate filter options from live car data
  const uniqueMakes = [...new Set(cars.map((car) => car.makeName))];
  const uniqueTransmissions = [...new Set(cars.map((car) => car.transmission))];
  const uniqueBodyTypes = [...new Set(cars.map((car) => car.bodyType))];
  const uniqueFuelTypes = [...new Set(cars.map((car) => car.fuel))];

  // Apply filters
  const filteredCars = cars.filter((car) => {
    const matchesMake = makeFilter === "" || car.makeName === makeFilter;
    const matchesPrice =
      priceFilter === "" || parseInt(car.price) <= parseInt(priceFilter);
    const matchesTransmission =
      transmissionFilter === "" || car.transmission === transmissionFilter;
    const matchesBodyType =
      bodyTypeFilter === "" || car.bodyType === bodyTypeFilter;
    const matchesFuel = fuelFilter === "" || car.fuel === fuelFilter;
    return (
      matchesMake &&
      matchesPrice &&
      matchesTransmission &&
      matchesBodyType &&
      matchesFuel
    );
  });

  return (
    <div className="p-8 pt-20 max-w-7xl mx-auto text-black">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl space-y-5 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Filter Vehicles
            </h2>

            {/* Make Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Make
              </label>
              <select
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">All Makes</option>
                {uniqueMakes.map((make, idx) => (
                  <option key={idx} value={make}>
                    {make}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Price
              </label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Price</option>
                <option value="30000">Under $30,000</option>
                <option value="50000">Under $50,000</option>
                <option value="70000">Under $70,000</option>
              </select>
            </div>

            {/* Transmission Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Transmission
              </label>
              <select
                value={transmissionFilter}
                onChange={(e) => setTransmissionFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Transmission</option>
                {uniqueTransmissions.map((type, idx) => (
                  <option key={idx} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Body Type Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Body Type
              </label>
              <select
                value={bodyTypeFilter}
                onChange={(e) => setBodyTypeFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Body Type</option>
                {uniqueBodyTypes.map((type, idx) => (
                  <option key={idx} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Fuel Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">
                Fuel Type
              </label>
              <select
                value={fuelFilter}
                onChange={(e) => setFuelFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Fuel Type</option>
                {uniqueFuelTypes.map((type, idx) => (
                  <option key={idx} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Vehicle Listings */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
          {filteredCars.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-lg my-auto">
              No cars found. Please adjust your filters.
            </div>
          ) : (
            filteredCars.map((car) => (
              <div
                key={car.vehicleID}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-2xl transform hover:scale-[1.02] transition duration-300 flex flex-col h-[370px]"
              >
                <Link
                  to={`/car/${car.vehicleID}`} // this directs the user to the individual car page
                  className="relative w-full h-56 overflow-hidden"
                >
                  <img
                    src={`http://localhost:3000/vehicle-images/${car.mainImage}`}
                    alt={car.modelName}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                  />
                </Link>

                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {car.makeName + ' ' + car.modelName}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{car.description}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {car.bodyType}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {car.transmission}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                      {car.fuel}
                    </span>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <p className="text-xl font-bold">
                      {new Intl.NumberFormat('en-AU', { // Format as currency
                        style: 'currency',
                        currency: 'AUD',
                        }).format(car.price)}
                    </p>
                    <button
                      onClick={() => navigate("/testDrive", { state: { car } })}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded shadow-sm"
                    >
                      Test drive
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default BrowsePage;

