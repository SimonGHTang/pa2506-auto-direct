import { useState } from "react";
import { useParams } from "react-router";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";

function CarDetailPage() {
  const { id } = useParams();
  const car = cars.find((c) => c.id === parseInt(id));

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!car) return <div className="p-8">Car not found.</div>;

  const handlePrev = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? car.image.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) =>
      prev === car.image.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="p-8 max-w-6xl mx-auto pt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left: Modern Image Carousel */}
        <div className="relative w-full">
          {/* Car Image */}
          <img
            src={getImageUrl(`../images/${car.image[currentImageIndex]}`)}
            alt={car.name}
            className="w-full h-[400px] object-cover rounded-xl shadow-lg"
          />

          {/* Left Side Clickable Area */}
          <button
            onClick={handlePrev}
            className="absolute top-0 left-0 w-[10%] h-full flex items-center justify-start bg-transparent hover:bg-black/10 transition"
          >
            <div className="bg-white/60 backdrop-blur-md rounded-full p-2 m-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="black"
                className="w-3 h-3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </div>
          </button>

          {/* Right Side Clickable Area */}
          <button
            onClick={handleNext}
            className="absolute top-0 right-0 w-[10%] h-full flex items-center justify-end bg-transparent hover:bg-black/10 transition"
          >
            <div className="bg-white/60 backdrop-blur-md rounded-full p-2 m-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="black"
                className="w-3 h-3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </button>
        </div>

        {/* Right: Modern Car Info */}
        <div className="pt-4 space-y-4 text-left pt-20">
          <h2 className="text-4xl font-bold text-gray-900">{car.name}</h2>

          <p className="text-md text-gray-500 leading-relaxed">{car.description}</p>

          <p className="text-3xl text-blue-700 font-bold mt-4">${car.price}</p>

          <div className="mt-8 space-y-4">
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Grade</span>
              <span className="font-medium text-gray-800">{car.grade || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Colour</span>
              <span className="font-medium text-gray-800">{car.colour || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Trim</span>
              <span className="font-medium text-gray-800">{car.trim || "N/A"}</span>
            </div>
            <div className="flex justify-between border-b pb-2">
              <span className="text-gray-500">Drivetrain</span>
              <span className="font-medium text-gray-800">{car.drivetrain || "N/A"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Engine Type</span>
              <span className="font-medium text-gray-800">{car.engineType || "N/A"}</span>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg shadow transition">
              Book a Test Drive
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg shadow transition">
              View Offers
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetailPage;
