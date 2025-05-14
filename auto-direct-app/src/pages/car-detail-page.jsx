// Imports
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";
import { Link } from "react-router-dom";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

function CarDetailPage() {
  // Get car ID from URL
  const { id } = useParams();

  // State for the selected car
  const [car, setCar] = useState(null);
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Controls visibility of the advice request form
  const [showAdviceForm, setShowAdviceForm] = useState(false);

  // Form data for advice request
  const [adviceForm, setAdviceForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Fetch car details and images from backend when page loads
  useEffect(() => {
    fetch(`http://localhost:3000/vehicle/vehicle-information/${parseInt(id)}`)
      .then((res) => res.json())
      .then((data) => {
        setCar(data.vehicle);
        setImages(data.images);
      })
      .catch((err) => console.error("Error fetching car:", err));
  }, [id]);

  // If no car is found, display a fallback
  if (!car) return <div className="p-8">Car not found.</div>;

  // Image gallery controls
  const handlePrev = () =>
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };
  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };
  const handleThumbnailClick = (index) => {
    setCurrentImageIndex(index);
  };

  // Update form values as the user types
  // Advice handlers
  const handleAdviceChange = (e) => {
    const { name, value } = e.target;
    setAdviceForm((p) => ({ ...p, [name]: value }));
  };
  // Handle form submission: save advice request to localStorage
  const handleAdviceSubmit = (e) => {
    e.preventDefault();

    const newRequest = {
      id: Date.now(),
      name: adviceForm.name,
      email: adviceForm.email,
      message: adviceForm.message,
      carId: car.vehicleID,
      carModel: car.modelName,
      submittedAt: new Date().toISOString(),
      status: "Pending",
    };

    const existing = JSON.parse(localStorage.getItem("adviceRequests")) || [];
    const updated = [...existing, newRequest];
    localStorage.setItem("adviceRequests", JSON.stringify(updated));

    alert("Thank you! Your request for advice has been sent.");
    setAdviceForm({ name: "", email: "", message: "" });
    setShowAdviceForm(false);
  };

  // Generate 3 similar random cars from static data
  const similarCars = cars
    .filter((c) => c.id !== car.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="p-8 max-w-6xl mx-auto pt-20 space-y-16">
      {/* 🔹 Image + Car Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Image Gallery */}
        {/* Image Carousel */}
        <div className="relative w-full">
          <img
            src={`http://localhost:3000/vehicle-images/${images[currentImageIndex]?.path}`}
            alt={car.name}
            className="w-full h-[400px] object-cover rounded-xl shadow-sm"
          />
          {/* Previous/Next buttons */}
          <button
            onClick={handlePrev}
            className="absolute top-0 left-0 w-[10%] h-full flex items-center justify-start hover:bg-black/10 transition"
          >
            <div className="bg-white/60 rounded-full p-2 m-4">←</div>
          </button>
          <button
            onClick={handleNext}
            className="absolute top-0 right-0 w-[10%] h-full flex items-center justify-end hover:bg-black/10 transition"
          >
            <div className="bg-white/60 rounded-full p-2 m-4">→</div>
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

        {/* Car Info + Actions */}
        <div className="pt-4 space-y-4 text-left">
          <h2 className="text-4xl font-bold text-gray-900">{car.modelName}</h2>
          <p className="text-md text-gray-500 leading-relaxed">
            {car.description}
          </p>
          <p className="text-3xl text-blue-700 font-bold mt-4">${car.price}</p>

          {/* Car summary specs */}
          <div className="mt-8 space-y-4">
            {[
              { label: "Transmission", value: car.transmission },
              { label: "Drive Type", value: car.driveType },
              { label: "Body Type", value: car.bodyType },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between border-b pb-2">
                <span className="text-gray-500">{item.label}</span>
                <span className="font-medium text-gray-800">
                  {item.value || "N/A"}
                </span>
              </div>
            </form>
          </div>

          {/* Action buttons: Test drive, purchase, advice */}
          <div className="mt-8">
            <div className="flex gap-4">
              <Link
                to={`/testDrive`}
                state={{ car }}
                className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg shadow-sm transition"
              >
                Book a Test Drive
              </Link>
              <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg shadow-sm transition">
                Purchase
              </button>
              <button
                onClick={() => setShowAdviceForm(!showAdviceForm)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-6 rounded-lg shadow-sm transition"
              >
                Request Advice
              </button>
            </div>

            {/* Advice Form */}
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                showAdviceForm
                  ? "max-h-[1000px] opacity-100 translate-y-0"
                  : "max-h-0 opacity-0 -translate-y-2"
              }`}
            >
              <form
                onSubmit={handleAdviceSubmit}
                className="mt-4 bg-white border border-gray-300 rounded-lg p-6 space-y-4 shadow"
              >
                <h4 className="text-lg font-bold text-gray-800 mb-2">
                  Ask a Question about this Vehicle
                </h4>
                <input
                  type="text"
                  name="name"
                  required
                  value={adviceForm.name}
                  onChange={handleAdviceChange}
                  placeholder="John Doe"
                  className="w-full border p-3 rounded"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={adviceForm.email}
                  onChange={handleAdviceChange}
                  placeholder="you@example.com"
                  className="w-full border p-3 rounded"
                />
                <textarea
                  name="message"
                  rows="3"
                  required
                  value={adviceForm.message}
                  onChange={handleAdviceChange}
                  placeholder="Your question..."
                  className="w-full border p-3 rounded"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded font-semibold transition"
                >
                  Send Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/*Overview + Dealership Map*/}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Specs Overview */}
        <div className="border-t border-b border-gray-300 p-6 bg-white">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Vehicle Overview
          </h3>
          <div className="grid gap-6 text-gray-700">
            {[
              { label: "Make", value: car.make, icon: "make.svg" },
              { label: "Model Name", value: car.modelName, icon: "model.svg" },
              { label: "Body Type", value: car.bodyType, icon: "body.svg" },
              { label: "Fuel", value: car.fuel, icon: "fuel.svg" },
              { label: "Drive Type", value: car.driveType, icon: "drive.svg" },
              { label: "Cylinders", value: car.cylinders, icon: "engine.svg" },
              { label: "Doors", value: car.doors, icon: "doors.svg" },
              {
                label: "Transmission",
                value: car.transmission,
                icon: "transmission.svg",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center border-b pb-2"
              >
                <span className="flex items-center font-medium">
                  <img
                    src={getImageUrl(`../assets/icons/${item.icon}`)}
                    alt={item.label}
                    className="w-5 h-5 mr-2"
                  />
                  {item.label}
                </span>
                <span>{item.value || "N/A"}</span>
              </div>
            </form>
          </div>
        </div>

        {/* Google Map */}
        <div className="border-t border-b border-gray-300 p-6 bg-white">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Nearby Dealerships
          </h3>
          <div className="w-full h-[400px] rounded-lg overflow-hidden shadow">
            <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
              <GoogleMap
                mapContainerStyle={{ width: "100%", height: "100%" }}
                center={{ lat: -33.8688, lng: 151.2093 }}
                zoom={11}
              >
                <Marker position={{ lat: -33.8688, lng: 151.2093 }} />
                <Marker position={{ lat: -33.8731, lng: 151.2065 }} />
                <Marker position={{ lat: -33.865, lng: 151.2165 }} />
              </GoogleMap>
            </LoadScript>
          </div>
        </div>
      </div>

      {/*Similar Vehicles */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Similar Vehicles
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {similarCars.map((similarCar) => (
            <Link
              key={similarCar.id}
              to={`/car/${similarCar.id}`}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getImageUrl(`../images/${similarCar.image[0]}`)}
                  alt={similarCar.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform hover:scale-110"
                />
              </div>
              <div className="p-4 flex flex-col">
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
