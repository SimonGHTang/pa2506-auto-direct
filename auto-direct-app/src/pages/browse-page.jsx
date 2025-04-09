// Browse component: Displays a grid of available cars
// Loop through each car in the cars array
// For each car, generate a clickable card (Link component) that navigates to the car's detail page
// - `to={`/car/${car.id}`}`: creates a dynamic URL like /car/1
// - `key={car.id}`: provides a unique key for React's rendering
// - Styling: Tailwind classes make each card white, rounded, with shadow and hover effects

// Inside each card:
// - <img>: shows the car image, cropped and rounded
// - <h3>: shows the car's name with bold styling
// - <p>: shows the car's price in a highlighted color
import React from "react";
import { Link } from "react-router-dom";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";

function BrowsePage() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-semibold text-purple-700 mb-4">
        Browse Cars
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <Link
            to={`/car/${car.id}`}
            key={car.id}
            className="bg-white p-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-300"
          >
            <img
              src={getImageUrl(`../images/${car.image}`)}
              alt={car.name}
              className="h-40 w-full object-cover rounded-md mb-2"
            />
            <h3 className="text-xl font-bold text-gray-800">{car.name}</h3>
            <p className="text-pink-600 font-semibold">{car.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default BrowsePage;
