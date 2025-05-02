import React, { useState } from "react";
import { Link } from "react-router-dom";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";

function BrowsePage() {
  const [makeFilter, setMakeFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [transmissionFilter, setTransmissionFilter] = useState("");
  const [bodyTypeFilter, setBodyTypeFilter] = useState("");

  const uniqueMakes = [...new Set(cars.map((car) => car.make))];
  const uniqueTransmissions = [...new Set(cars.map((car) => car.transmission))];
  const uniqueBodyTypes = [...new Set(cars.map((car) => car.bodyType))];

  const filteredCars = cars.filter((car) => {
    const matchesMake = makeFilter === "" || car.make === makeFilter;
    const matchesPrice =
      priceFilter === "" || parseInt(car.price.replace(/\D/g, "")) <= parseInt(priceFilter);
    const matchesTransmission = transmissionFilter === "" || car.transmission === transmissionFilter;
    const matchesBodyType = bodyTypeFilter === "" || car.bodyType === bodyTypeFilter;
    return matchesMake && matchesPrice && matchesTransmission && matchesBodyType;
  });

  return (
    <div className="p-8 pt-20 max-w-7xl mx-auto text-black">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

        {/* Filters - Moved to Left Side */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm space-y-5 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Filter Vehicles</h2>

            {/* Make */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Make</label>
              <select
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value)}
                className="w-full p-3 border rounded-lg"
              >
                <option value="">All Makes</option>
                {uniqueMakes.map((make, index) => (
                  <option key={index} value={make}>{make}</option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Price</label>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full p-3 border rounded-lg"
              >
                <option value="">Any Price</option>
                <option value="30000">Under $30,000</option>
                <option value="50000">Under $50,000</option>
                <option value="70000">Under $70,000</option>
              </select>
            </div>

            {/* Transmission */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Transmission</label>
              <select
                value={transmissionFilter}
                onChange={(e) => setTransmissionFilter(e.target.value)}
                className="w-full p-3 border rounded-lg"
              >
                <option value="">Any Transmission</option>
                {uniqueTransmissions.map((type, index) => (
                  <option key={index} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Body Type */}
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Body Type</label>
              <select
                value={bodyTypeFilter}
                onChange={(e) => setBodyTypeFilter(e.target.value)}
                className="w-full p-3 border rounded-lg"
              >
                <option value="">Any Body Type</option>
                {uniqueBodyTypes.map((type, index) => (
                  <option key={index} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Car Listings - Now on Right */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {filteredCars.map((car) => (
            <Link
              to={`/car/${car.id}`}
              key={car.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transform hover:scale-[1.03] transition duration-300 flex flex-col"
            >
              <div className="relative w-full h-56 overflow-hidden">
                <img
                  src={getImageUrl(`../images/${car.image[0]}`)}
                  alt={car.name}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{car.name}</h3>
                <p className="text-blue-600 text-lg font-bold">${car.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BrowsePage;
