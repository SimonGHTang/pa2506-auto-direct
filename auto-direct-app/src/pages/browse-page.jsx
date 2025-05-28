import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";

function BrowsePage() {
  const [allCars, setAllCars] = useState([]);
  const [cars, setCars] = useState([]);
  const [makeFilter, setMakeFilter] = useState([]);
  const [priceFilter, setPriceFilter] = useState([]);
  const [transmissionFilter, setTransmissionFilter] = useState([]);
  const [bodyTypeFilter, setBodyTypeFilter] = useState([]);
  const [fuelFilter, setFuelFilter] = useState([]);

  const [filterOptions, setFilterOptions] = useState({
    makes: [],
    transmissions: [],
    bodyTypes: [],
    fuels: []
  });

   // Favorite state: track favorited car IDs
  const [favorites, setFavorites] = useState([]);
  const toggleFavorite = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };


  // page values change itemsPerPage to show more or less items
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const navigate = useNavigate();

  // Fetch all cars and filter options initially
  useEffect(() => {
    fetch("http://localhost:3000/vehicle/browse-vehicles")
      .then(res => res.json())
      .then(data => {
        setAllCars(data);
        setCars(data);
        setFilterOptions({
          makes: [...new Set(data.map(car => car.makeName))],
          transmissions: [...new Set(data.map(car => car.transmission))],
          bodyTypes: [...new Set(data.map(car => car.bodyType))],
          fuels: [...new Set(data.map(car => car.fuel))]
        });
      })
      .catch(err => console.error("Failed to fetch vehicles:", err));
  }, []);

  // Filter locally when filters change
  useEffect(() => {
    const filtered = allCars.filter(car => {
      if (makeFilter.length && !makeFilter.includes(car.makeName)) return false;
      if (priceFilter.length) {
        const match = priceFilter.some(p => car.price <= Number(p));
        if (!match) return false;
      }
      if (transmissionFilter.length && !transmissionFilter.includes(car.transmission)) return false;
      if (bodyTypeFilter.length && !bodyTypeFilter.includes(car.bodyType)) return false;
      if (fuelFilter.length && !fuelFilter.includes(car.fuel)) return false;
      return true;
    });
    setCars(filtered);
    setCurrentPage(1);
  }, [allCars, makeFilter, priceFilter, transmissionFilter, bodyTypeFilter, fuelFilter]);

  // Helper to toggle values
  const toggleFilter = (value, setter, current) => {
    setter(
      current.includes(value)
        ? current.filter(x => x !== value)
        : [...current, value]
    );
  };

  // Pagination logic 
  const totalPages = Math.ceil(cars.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedCars = cars.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="p-8 pt-20 max-w-7xl mx-auto text-black">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Filter Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl space-y-5 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Filter Vehicles</h2>
            {/* Make Filter */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Make</p>
              <div className="space-y-1 max-h-20 overflow-y-auto">
                {filterOptions.makes.map((make, idx) => (
                  <label key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={makeFilter.includes(make)}
                      onChange={() => toggleFilter(make, setMakeFilter, makeFilter)}
                    />
                    <span className="text-gray-700">{make}</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Price Filter */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Price</p>
              <div className="space-y-1 max-h-20 overflow-y-auto">
                {[
                  { label: "Under $30,000", value: "30000" },
                  { label: "Under $50,000", value: "50000" },
                  { label: "Under $70,000", value: "70000" }
                ].map((opt, idx) => (
                  <label key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={priceFilter.includes(opt.value)}
                      onChange={() => toggleFilter(opt.value, setPriceFilter, priceFilter)}
                    />
                    <span className="text-gray-700">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Transmission Filter */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Transmission</p>
              <div className="space-y-1 max-h-20 overflow-y-auto">
                {filterOptions.transmissions.map((type, idx) => (
                  <label key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={transmissionFilter.includes(type)}
                      onChange={() => toggleFilter(type, setTransmissionFilter, transmissionFilter)}
                    />
                    <span className="text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Body Type Filter */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Body Type</p>
              <div className="space-y-1 max-h-20 overflow-y-auto">
                {filterOptions.bodyTypes.map((type, idx) => (
                  <label key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={bodyTypeFilter.includes(type)}
                      onChange={() => toggleFilter(type, setBodyTypeFilter, bodyTypeFilter)}
                    />
                    <span className="text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Fuel Filter */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-1">Fuel Type</p>
              <div className="space-y-1 max-h-20 overflow-y-auto">
                {filterOptions.fuels.map((type, idx) => (
                  <label key={idx} className="flex items-center">
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={fuelFilter.includes(type)}
                      onChange={() => toggleFilter(type, setFuelFilter, fuelFilter)}
                    />
                    <span className="text-gray-700">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>
        {/* Vehicle Listings */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[500px]">
            {paginatedCars.length === 0 ? (
              <div className="col-span-full text-center text-gray-500 text-lg my-auto">
                No cars found. Please adjust your filters.
              </div>
            ) : (
              paginatedCars.map(car => (
                <div
                  key={car.vehicleID}
                  className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transform hover:scale-[1.02] transition duration-300 flex flex-col h-[370px]"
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
                      {`${car.makeName} ${car.modelName}`}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{car.description}</p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{car.bodyType}</span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{car.transmission}</span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">{car.fuel}</span>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <p className="text-xl font-bold">
                        {new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(car.price)}
                      </p>
                      <div className="flex items-center space-x-2 px-1">
                        {/* Favorite button */}
                        <button
                          onClick={() => toggleFavorite(car.vehicleID)}
                          className={`p-2 rounded-full ${favorites.includes(car.vehicleID) ? ' bg-red-200 hover:bg-red-300' : ' hover:bg-gray-300'}`}
                        >
                          <Heart
                            className={`w-5 h-5 ${favorites.includes(car.vehicleID) ? 'text-red-600' : 'text-gray-600'}`}
                          />
                        </button>
                        {/* Test drive button */}
                        <button
                          onClick={() => navigate("/testDrive", { state: { car } })}
                          className="bg-black text-white hover:bg-white hover:text-black text-sm px-3 py-1 rounded shadow-sm flex items-center"
                        >
                          Test drive
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* page Controls with arrows */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-4 mt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                aria-label="Previous page"
                className="p-2 bg-gray-200 rounded-full disabled:opacity-50"
              >
              {/* this is HTML Enitity for arrow HTMl*/}
                &#171;
              </button>
              <span className="text-gray-700">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                aria-label="Next page"
                className="p-2 bg-gray-200 rounded-full disabled:opacity-50"
              >
                &#187;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default BrowsePage;
