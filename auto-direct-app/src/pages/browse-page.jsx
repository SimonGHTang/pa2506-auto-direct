import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";

function BrowsePage() {
  const [makeFilter, setMakeFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [transmissionFilter, setTransmissionFilter] = useState("");
  const [bodyTypeFilter, setBodyTypeFilter] = useState("");
  const [fuelFilter, setFuelFilter] = useState("");

  const navigate = useNavigate();

  const uniqueMakes = [...new Set(cars.map((car) => car.make))];
  const uniqueTransmissions = [...new Set(cars.map((car) => car.transmission))];
  const uniqueBodyTypes = [...new Set(cars.map((car) => car.bodyType))];
  const uniqueFuelTypes = [...new Set(cars.map((car) => car.fuel))];

  const filteredCars = cars.filter((car) => {
    const matchesMake = makeFilter === "" || car.make === makeFilter;
    const matchesPrice =
      priceFilter === "" ||
      parseInt(car.price.replace(/\D/g, "")) <= parseInt(priceFilter);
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
        {/* Filters - Left Side */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl space-y-5 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Filter Vehicles
            </h2>

            {/* Make */}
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
                {uniqueMakes.map((make, index) => (
                  <option key={index} value={make}>
                    {make}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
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

            {/* Transmission */}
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
                {uniqueTransmissions.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Body Type */}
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
                {uniqueBodyTypes.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* Fuel Type */}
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
                {uniqueFuelTypes.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Car Listings - Right Side */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
          {filteredCars.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 text-lg my-auto">
              No cars found. Please adjust your filters.
            </div>
          ) : (
            filteredCars.map((car) => (
              <div
                key={car.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transform hover:scale-[1.02] transition duration-300 flex flex-col h-[370px]"
              >
                {/* Image */}
                <Link
                  to={`/car/${car.id}`}
                  className="relative w-full h-56 overflow-hidden"
                >
                  <img
                    src={getImageUrl(`../images/${car.image[0]}`)}
                    alt={car.name}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                  />
                </Link>

                {/* Car Info */}
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {car.modelName} {car.make}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3">{car.description}</p>

                  {/* Specs */}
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
                    <p className="text-xl font-bold">${car.price}</p>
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
