import React, { useState } from "react";
import { Link } from "react-router-dom";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";

function BrowsePage() {
  const [makeFilter, setMakeFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [transmissionFilter, setTransmissionFilter] = useState("");
  const [bodyTypeFilter, setBodyTypeFilter] = useState("");

  // Simple filter logic for future use
  const filteredCars = cars.filter((car) => {
    const matchesMake = makeFilter === "" || car.make === makeFilter;
    const matchesPrice = priceFilter === "" || parseInt(car.price.replace(/\D/g, "")) <= parseInt(priceFilter);
    const matchesTransmission = transmissionFilter === "" || car.transmission === transmissionFilter;
    const matchesBodyType = bodyTypeFilter === "" || car.bodyType === bodyTypeFilter;
    return matchesMake && matchesPrice && matchesTransmission && matchesBodyType;
  });

  return (
    <div className="p-8 pt-15 max-w-7xl mx-auto text-black">
      <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Browse Our Vehicles
      </h2>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        {/* Make Filter */}
        <select
          value={makeFilter}
          onChange={(e) => setMakeFilter(e.target.value)}
          className="p-3 border rounded-lg"
        >
          <option value="">All Makes</option>
          <option value="Toyota">Toyota</option>
          <option value="Ford">Ford</option>
          <option value="BMW">BMW</option>
          {/* Add more here*/}
        </select>

        {/* Price Filter */}
        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
          className="p-3 border rounded-lg"
        >
          <option value="">Any Price</option>
          <option value="30000">Under $30,000</option>
          <option value="50000">Under $50,000</option>
          <option value="70000">Under $70,000</option>
        </select>

        {/* Transmission Filter */}
        <select
          value={transmissionFilter}
          onChange={(e) => setTransmissionFilter(e.target.value)}
          className="p-3 border rounded-lg"
        >
          <option value="">Any Transmission</option>
          <option value="Automatic">Automatic</option>
          <option value="Manual">Manual</option>
          {/* Add more if needed */}
        </select>

        {/* Body Type Filter */}
        <select
          value={bodyTypeFilter}
          onChange={(e) => setBodyTypeFilter(e.target.value)}
          className="p-3 border rounded-lg"
        >
          <option value="">Any Body Type</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Hatchback">Hatchback</option>
          <option value="Ute">Ute</option>
          {/* Add more if needed */}
        </select>
      </div>

      {/* Cars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
              <p className="text-blue-600 text-lg font-bold">{car.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default BrowsePage;
