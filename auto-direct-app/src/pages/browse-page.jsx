import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function BrowsePage() {
  const [cars, setCars] = useState([]);
  const [makeFilter, setMakeFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [transmissionFilter, setTransmissionFilter] = useState("");
  const [bodyTypeFilter, setBodyTypeFilter] = useState("");
  const [fuelFilter, setFuelFilter] = useState("");

  const [filterOptions, setFilterOptions] = useState({
    makes: [],
    transmissions: [],
    bodyTypes: [],
    fuels: []
  });

  const navigate = useNavigate();

  // Fetch filter options on load
  useEffect(() => {
    fetch("http://localhost:3000/vehicle/browse-vehicles")
      .then((res) => res.json())
      .then((data) => {
        setCars(data);

        // Extract filter values from the fetched cars
        setFilterOptions({
          makes: [...new Set(data.map((car) => car.makeName))],
          transmissions: [...new Set(data.map((car) => car.transmission))],
          bodyTypes: [...new Set(data.map((car) => car.bodyType))],
          fuels: [...new Set(data.map((car) => car.fuel))]
        });
      })
      .catch((err) => console.error("Failed to fetch vehicles:", err));
  }, []);

  // Re-fetch vehicles when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (makeFilter) params.append("make", makeFilter);
    if (priceFilter) params.append("price", priceFilter);
    if (transmissionFilter) params.append("transmission", transmissionFilter);
    if (bodyTypeFilter) params.append("bodyType", bodyTypeFilter);
    if (fuelFilter) params.append("fuel", fuelFilter);

    fetch(`http://localhost:3000/vehicle/browse-vehicles?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching filtered cars:", err));
  }, [makeFilter, priceFilter, transmissionFilter, bodyTypeFilter, fuelFilter]);

  return (
    <div className="p-8 pt-20 max-w-7xl mx-auto text-black">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl space-y-5 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Filter Vehicles</h2>

            {/* Make Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Make</label>
              <select
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">All Makes</option>
                {filterOptions.makes.map((make, id) => (
                  <option key={id} value={make}>{make}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Price</label>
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
              <label className="text-sm font-medium text-gray-700 block mb-1">Transmission</label>
              <select
                value={transmissionFilter}
                onChange={(e) => setTransmissionFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Transmission</option>
                {filterOptions.transmissions.map((type, id) => (
                  <option key={id} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Body Type Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Body Type</label>
              <select
                value={bodyTypeFilter}
                onChange={(e) => setBodyTypeFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Body Type</option>
                {filterOptions.bodyTypes.map((type, id) => (
                  <option key={id} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Fuel Filter */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Fuel Type</label>
              <select
                value={fuelFilter}
                onChange={(e) => setFuelFilter(e.target.value)}
                className="w-full p-3 border-b border-gray-300 rounded-none focus:outline-none focus:border-blue-500"
              >
                <option value="">Any Fuel Type</option>
                {filterOptions.fuels.map((type, id) => (
                  <option key={id} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Vehicle Listings */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
          {cars.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-lg my-auto">
              No cars found. Please adjust your filters.
            </div>
          ) : (
            cars.map((car) => (
              <div
                key={car.vehicleID}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-2xl transform hover:scale-[1.02] transition duration-300 flex flex-col h-[370px]"
              >
                <Link to={`/car/${car.vehicleID}`} className="relative w-full h-56 overflow-hidden">
                  <img
                    src={`http://localhost:3000/vehicle-images/${car.mainImage}`}
                    alt={car.modelName}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                  />
                </Link>

                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {car.makeName + " " + car.modelName}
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
                      {new Intl.NumberFormat("en-AU", {
                        style: "currency",
                        currency: "AUD",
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


