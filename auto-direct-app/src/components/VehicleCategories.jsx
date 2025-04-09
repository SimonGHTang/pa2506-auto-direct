import React from "react";
import getImageUrl from "./getImageUrl";

// List of vehicle categories to display
// Each object includes name, description, and image path
const categories = [
  {
    name: "Hatch and sedans",
    desc: "City cars with everything you need for urban living.",
    img: getImageUrl('../images/hatch.png'),
  },
  {
    name: "SUVs and 4WDs",
    desc: "Smart companions designed to thrive in Australian terrain.",
    img: getImageUrl('../images/suv.png'),
  },
  {
    name: "Utes and vans",
    desc: "Tough and intelligent vehicles built for hard work.",
    img: getImageUrl('../images/ute.png'),
  },
  {
    name: "Sports and performance",
    desc: "Dynamic sports cars engineered for precision driving.",
    img: getImageUrl('../images/supercar2.png'),
  },
];

// React functional component to render the vehicle categories section
const VehicleCategories = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Tabs for vehicle type selection - only 'New' is active for now */}
      <div className="mb-6 border-b border-gray-200">
        <nav className="flex space-x-8 text-lg">
          <span className="font-semibold border-b-2 border-blue-600 text-blue-700 pb-2 cursor-pointer">
            New
          </span>
        </nav>
      </div>

      {/* Grid of category cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Map through the categories array to generate a card for each category */}
        {categories.map((cat) => (
          <div key={cat.name} className="group">
            {/* Image container with hover effect */}
            <div className="overflow-hidden rounded-md shadow-md">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            {/* Text content */}
            <div className="mt-4">
              <h3 className="text-xl font-semibold text-gray-900">
                {cat.name}
              </h3>
              <p className="text-sm text-gray-600 mt-1">{cat.desc}</p>
              <a
                href="/browse"
                className="text-sm font-semibold text-blue-600 mt-2 inline-block hover:underline"
              >
                See them all →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default VehicleCategories;
