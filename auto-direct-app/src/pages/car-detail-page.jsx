import { useState, useEffect } from "react";
import { useParams } from "react-router";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";
import { Link } from "react-router-dom";

function CarDetailPage() {
  const { id } = useParams();
  //const car = cars.find((c) => c.id === parseInt(id));
  const [car, setCar] = useState(null);
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const [adviceForm, setAdviceForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    fetch(`http://localhost:3000/vehicle/vehicle-information/${parseInt(id)}`)
      .then((res) => res.json())
      .then((data) => {
        setCar(data.vehicle);
        setImages(data.images);
      })
      .catch((err) => console.error("Error fetching car:", err));
  }, [id]);

	if (!car) return <div className="p-8">Car not found.</div>;

	const handlePrev = () => {
		setCurrentImageIndex((prev) =>
			prev === 0 ? images.length - 1 : prev - 1
		);
	};

	const handleNext = () => {
		setCurrentImageIndex((prev) =>
			prev === images.length - 1 ? 0 : prev + 1
		);
	};

  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  const handleAdviceChange = (e) => {
    const { name, value } = e.target;
    setAdviceForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdviceSubmit = (e) => {
    e.preventDefault();
    console.log("Advice request submitted:", {
      ...adviceForm,
      carId: car.vehicleID,
      carName: car.modelName,
    });
    alert("Thank you! Your request for advice has been sent.");
    setAdviceForm({ name: "", email: "", message: "" });
  };

  // Get 3 random cars excluding the current one
  const similarCars = cars
    .filter((c) => c.id !== car.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="p-8 max-w-6xl mx-auto pt-20 space-y-16">
      {/* Top Section: Image + Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Left: Image Carousel */}
        <div className="relative w-full">
          <img
            //src={getImageUrl(`../images/${car.image[currentImageIndex]}`)}
            src={`http://localhost:3000/vehicle-images/${images[currentImageIndex].path}`}
            alt={car.name}
            className="w-full h-[400px] object-cover rounded-xl shadow-sm"
          />

          {/* Left Arrow */}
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </div>
          </button>

          {/* Right Arrow */}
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </button>

          {/* Thumbnails */}
          <div className="flex justify-center gap-2 mt-4 flex-wrap">
            {images.map((img, index) => (
              <img
                key={index}
                src={`http://localhost:3000/vehicle-images/${img.path}`}
                alt={`Thumbnail ${index + 1}`}
                onClick={() => handleThumbnailClick(index)}
                className={`w-20 h-14 object-cover rounded cursor-pointer border ${
                  index === currentImageIndex
                    ? "border-blue-500 ring-2 ring-blue-400"
                    : "border-gray-300 hover:border-gray-500"
                } transition`}
              />
            ))}
          </div>
        </div>

        {/* Right: Car Info */}
        <div className="pt-4 space-y-4 text-left">
          <h2 className="text-4xl font-bold text-gray-900">{car.modelName}</h2>
          <p className="text-md text-gray-500 leading-relaxed">
            {car.description}
          </p>
          <p className="text-3xl text-blue-700 font-bold mt-4">${car.price}</p>

          <div className="mt-8 space-y-4">
            {[
              { label: "Transmission", value: car.transmission },
              { label: "Drive Type", value: car.driveType },
              { label: "Body Type", value: car.bodyType },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between ${
                  idx < 4 ? "border-b pb-2" : ""
                }`}
              >
                <span className="text-gray-500">{item.label}</span>
                <span className="font-medium text-gray-800">
                  {item.value || "N/A"}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-4">
            <Link
              to={`/testDrive`}
              state={{ car }}
              className="inline-block bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg shadow-sm transition text-center"
            >
              Book a Test Drive
            </Link>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg shadow-sm transition">
              Purchase
            </button>
          </div>
        </div>
      </div>

      {/* Overview + Advice Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Overview Section */}
        <div className="border-t border-b border-gray-300 p-6 bg-white">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Vehicle Overview
          </h3>
          <div className="grid grid-cols-1 gap-6 text-gray-700">
            {[
              { label: "Make", value: car.make, icon: "make.png" },
              {
                label: "Model Name",
                value: car.modelName || car.name,
                icon: "model.png",
              },
              { label: "Body Type", value: car.bodyType, icon: "body.png" },
              { label: "Fuel", value: car.fuel, icon: "fuel.png" },
              { label: "Drive Type", value: car.driveType, icon: "drive.png" },
              {
                label: "Cylinders",
                value: car.cylinders,
                icon: "cylinders.png",
              },
              { label: "Doors", value: car.doors, icon: "doors.png" },
              {
                label: "Transmission",
                value: car.transmission,
                icon: "transmission.png",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`flex justify-between items-center border-b pb-2 ${
                  idx === 7 ? "border-none pb-0" : ""
                }`}
              >
                <span className="flex items-center font-medium text-gray-700">
                  <img
                    src={getImageUrl(`../assets/icons/${item.icon}`)}
                    alt={item.label}
                    className="w-5 h-5 mr-2"
                  />
                  {item.label}
                </span>
                <span>{item.value || "N/A"}</span>
              </div>
            ))}

            <div className="mt-4">
              <p className="text-gray-600">
                <span className="font-medium text-gray-800">
                  Full Description:
                </span>
                <br />
                {car.description || "No additional details provided."}
              </p>
            </div>
          </div>
        </div>

        {/* Advice Request Section */}
        <div className="border-t border-b border-gray-300 p-6 bg-white">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Request Advice
          </h3>
          <form onSubmit={handleAdviceSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={adviceForm.name}
                onChange={handleAdviceChange}
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                value={adviceForm.email}
                onChange={handleAdviceChange}
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-700">
                Your Question
              </label>
              <textarea
                name="message"
                required
                value={adviceForm.message}
                onChange={handleAdviceChange}
                rows="4"
                className="w-full border border-gray-300 p-3 rounded focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="What would you like to ask about this vehicle?"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold transition"
            >
              Send Request
            </button>
          </form>
        </div>
      </div>
      
      {/* Similar Vehicles Section */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Similar Vehicles
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {similarCars.map((similarCar) => (
            <Link
              key={similarCar.id}
              to={`/car/${similarCar.id}`}
              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <div className="relative w-full h-48 overflow-hidden">
                <img
                  src={getImageUrl(`../images/${similarCar.image[0]}`)}
                  alt={similarCar.name}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 hover:scale-110"
                />
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h4 className="text-lg font-semibold text-gray-900">
                  {similarCar.modelName} {similarCar.make}
                </h4>
                <p className="text-sm text-gray-500 mb-2">
                  {similarCar.bodyType}
                </p>
                <p className="text-blue-700 font-bold mt-auto">
                  ${similarCar.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CarDetailPage;
