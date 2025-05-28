import { useState, useEffect } from "react";
import { useParams } from "react-router";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { Heart } from "lucide-react";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [dealerships, setDealerships] = useState([]);
  const userID = Cookies.get("userID");

     // Favorite state: track favorited car IDs
    const [favorites, setFavorites] = useState([]);
    const toggleFavorite = (id) => {
      setFavorites(prev =>
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    };

  // state for modals
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    name: "",
    email: "",
    phone: "",
    customerNotes: "",
  });
  const [showAdviceForm, setShowAdviceForm] = useState(false);
  const [adviceForm, setAdviceForm] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    message: "",
  });
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [purchaseForm, setPurchaseForm] = useState({ email: "" });

  // Fetch dealerships from backend
  const fetchDealerships = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/manage-dealerships/manage"
      );
      const data = await response.json();
      setDealerships(data.dealerships || []);
    } catch (error) {
      console.error("Error fetching dealerships:", error);
    }
  };

  // Fetch car info and dealerships on mount or when ID changes
  useEffect(() => {
    fetch(`http://localhost:3000/vehicle/vehicle-information/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCar(data.vehicle);
        setImages(data.images);
      })
      .catch((err) => console.error("Error fetching car:", err));

    fetchDealerships();
  }, [id]);

  if (!car) return <div className="p-8">Car not found.</div>;

  // Format car.price for AUD
  const priceFormat = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(car.price);

  const handlePrev = () =>
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const handleNext = () =>
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const handleThumbnailClick = (i) => setCurrentImageIndex(i);

  // booking handlers
  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm((p) => ({ ...p, [name]: value }));
  };
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your test drive has been booked.");
    setBookingForm({ name: "", email: "", phone: "", customerNotes: "" });
    setShowBookingForm(false);
  };

  // advice handlers
  const handleAdviceChange = (e) => {
    const { name, value } = e.target;
    setAdviceForm((p) => ({ ...p, [name]: value }));
  };
  const handleAdviceSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      id: Date.now(),
      ...adviceForm,
      carId: id,
      user: userID,
    };

     const adviceResponse = fetch(
      "http://localhost:3000/vehicle/request-advice",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requester: userID,
          vehicleID: id,
          description: adviceForm.message,
        }),
      }
    );
    alert("Thank you! Your request for advice has been sent.");
    setAdviceForm({
      name: "",
      email: "",
      phone: "",
      suburb: "",
      message: ""
    });
    setShowAdviceForm(false);
  };

  // purchase handlers
  const handlePurchaseChange = (e) => {
    const { name, value } = e.target;
    setPurchaseForm((p) => ({ ...p, [name]: value }));
  };
  const handlePurchaseSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you! We'll contact you at ${purchaseForm.email} to complete your purchase.`
    );
    setPurchaseForm({ email: "" });
    setShowPurchaseForm(false);
  };

  const similarCars = cars
    .filter((c) => c.id !== car.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  return (
    <div className="p-8 max-w-6xl mx-auto pt-20 space-y-16">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        {/* Image Carousel */}
        <div className="relative w-full">
          <img
            src={`http://localhost:3000/vehicle-images/${images[currentImageIndex]?.path}`}
            alt={car.name}
            className="w-full h-[400px] object-cover rounded-xl shadow-sm"
          />
          <button
            onClick={handlePrev}
            className="absolute top-0 left-0 w-[10%] h-full flex items-center justify-start hover:bg-black/10 transition"
          >
            <div className="bg-white/60 rounded-full p-2 m-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="black"
                strokeWidth="2"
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
          <button
            onClick={handleNext}
            className="absolute top-0 right-0 w-[10%] h-full flex items-center justify-end hover:bg-black/10 transition"
          >
            <div className="bg-white/60 rounded-full p-2 m-4">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="black"
                strokeWidth="2"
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
          <div className="flex justify-center gap-2 mt-4 flex-wrap">
            {images.map((img, idx) => (
              <img
                key={idx}
                src={`http://localhost:3000/vehicle-images/${img.path}`}
                alt={`Thumb ${idx + 1}`}
                onClick={() => handleThumbnailClick(idx)}
                className={`w-20 h-14 object-cover rounded cursor-pointer border ${
                  idx === currentImageIndex
                    ? "border-blue-500 ring-2 ring-blue-400"
                    : "border-gray-300 hover:border-gray-500"
                } transition`}
              />
            ))}
          </div>
        </div>

        {/* Car Info + Actions */}
        <div className="pt-4 space-y-4 text-left">
            <div className="flex items-center justify-between">
              {/* fav button*/ }
          
              <h2 className="text-4xl font-bold text-gray-900">
                {`${car.makeName} ${car.modelName}`}
              </h2>
                  <button
                onClick={() => toggleFavorite(car.vehicleID)}
                className={`p-2 rounded-full border transition 
                  ${favorites.includes(car.vehicleID) 
                    ? 'bg-red-100 border-red-400 hover:bg-red-200' 
                    : 'bg-gray-100 border-gray-200 hover:bg-gray-200'}`}
                aria-label="Favorite"
              >
                <Heart
                  className={`w-6 h-6 transition 
                    ${favorites.includes(car.vehicleID) 
                      ? 'text-red-600 fill-red-600' 
                      : 'text-gray-500'}`}
                  fill={favorites.includes(car.vehicleID) ? "currentColor" : "none"}
                />
              </button>
            </div>

          <p className="text-md text-black leading-relaxed">
            {car.description}
          </p>

          <p className="text-3xl text-black font-bold mt-4">{priceFormat}</p>

          <div className="mt-8 space-y-4">
            {[
              { label: "Transmission", value: car.transmission },
              { label: "Drive Type", value: car.driveType },
              { label: "Body Type", value: car.bodyType },
            ].map((it, i) => (
              <div key={i} className="flex justify-between border-b pb-2">
                <span className="text-gray-500">{it.label}</span>
                <span className="font-medium text-gray-800">
                  {it.value || "N/A"}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex gap-1">
            <button
              onClick={() => setShowBookingForm(true)}
              className="bg-transparent border-2 border-black text-black font-semibold py-2 px-6 rounded-lg  transition hover:bg-black hover:text-white flex-1"
            >
              Book Test Drive
            </button>
            <button
              onClick={() => setShowAdviceForm(true)}
              className="bg-transparent border-2 border-black text-black font-semibold py-2 px-6 rounded-lg  transition hover:bg-black hover:text-white flex-1"
            >
              Request Advice
            </button>            
            <button
              onClick={() => setShowPurchaseForm(true)}
              className="bg-black border-2 border-black text-white font-semibold py-2 px-6 rounded-lg  transition hover:bg-black hover:text-white flex-1"
            >
              Purchase
            </button>

          </div>
        </div>
      </div>

      {/* Overview */}
      <div className="border border-gray-50 rounded-md p-6 bg-white">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Vehicle Overview
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
          {[
            { label: "Make", value: car.makeName, icon: "make.svg" },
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
          ].map((it, i) => (
            <div key={i} className="flex items-center">
              <div className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center mr-2">
                <img
                  src={getImageUrl(`../assets/icons/${it.icon}`)}
                  alt={it.label}
                  className="w-5 h-5"
                />
              </div>
              <span className="font-normal text-gray-800">{it.label}:</span>
              <span className="ml-auto font-medium text-gray-700">
                {it.value || "N/A"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Leaflet map showing dealerships */}
      <div className="p-6 bg-white relative z-0">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Nearby Dealerships
        </h3>
        <div className="w-full h-[400px] rounded-lg overflow-hidden shadow">
          <MapContainer
            center={[-33.8688, 151.2093]}
            zoom={13}
            scrollWheelZoom={false}
            style={{ width: "100%", height: "100%" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
            />
            {dealerships.map((d) => (
              <Marker
                key={d.dealerID}
                position={[parseFloat(d.longitude), parseFloat(d.latitude)]}
              >
                <Popup>
                  <h4 className="font-semibold">{d.dealerName}</h4>
                  <p className="text-sm">{`${d.streetNo} ${d.streetName}, ${d.suburb}`}</p>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>

      {/* Similar Vehicles */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Similar Vehicles
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {similarCars.map((c) => (
            <Link
              key={c.id}
              to={`/car/${c.id}`}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getImageUrl(`../images/${c.image[0]}`)}
                  alt={c.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform hover:scale-110"
                />
              </div>
              <div className="p-4 flex flex-col">
                <h4 className="text-lg font-semibold text-gray-900">
                  {c.modelName} {c.make}
                </h4>
                <p className="text-sm text-gray-500 mb-2">{c.bodyType}</p>
                <p className="text-black font-bold mt-auto">
                  {new Intl.NumberFormat("en-AU", {
                    style: "currency",
                    currency: "AUD",
                  }).format(c.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingForm && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm"
          onClick={() => setShowBookingForm(false)}
        >
          <div
            className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-3xl font-semibold text-center mb-8">
              Book a Test Drive
            </h3>
            <form onSubmit={handleBookingSubmit} className="space-y-5">
              <div className="grid grid-cols- md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name*"
                  required
                  value={bookingForm.name}
                  onChange={handleBookingChange}
                  className="border rounded p-3 w-full"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  required
                  value={bookingForm.email}
                  onChange={handleBookingChange}
                  className="border rounded p-3 w-full"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone*"
                  required
                  value={bookingForm.phone}
                  onChange={handleBookingChange}
                  className="border rounded p-3 w-full"
                />
              </div>
              <textarea
                name="customerNotes"
                rows={4}
                value={bookingForm.customerNotes}
                onChange={handleBookingChange}
                className="border rounded p-3 w-full"
                placeholder="Enter text here"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-6 py-2 rounded hover:bg-white hover:text-black border font-semibold text-lg"
                >
                  Send
                </button>
              </div>
            </form>
            <div className="text-xs text-gray-500 mt-4">
              Disclaimer: By clicking the 'Send' button you acknowledge you have read and agree to abide by the Auto Direct&nbsp;
              <a href="#" className="text-blue-600 underline">Privacy Policy</a>.
              When you use this enquiry form your contact details will be forwarded to the seller so they can contact you directly.
            </div>
          </div>
        </div>
      )}

      {/* Advice Modal */}
      {showAdviceForm && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm"
          onClick={() => setShowAdviceForm(false)}
        >
          <div
            className="bg-white p-8 rounded-lg shadow-lg w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-3xl font-semibold text-center mb-8">
              Contact Seller
            </h3>
            <form onSubmit={handleAdviceSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name*"
                  required
                  value={adviceForm.name}
                  onChange={handleAdviceChange}
                  className="border rounded p-3 w-full"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email*"
                  required
                  value={adviceForm.email}
                  onChange={handleAdviceChange}
                  className="border rounded p-3 w-full"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone*"
                  required
                  value={adviceForm.phone}
                  onChange={handleAdviceChange}
                  className="border rounded p-3 w-full"
                />
              </div>
              <div>
                <input
                  type="text"
                  name="suburb"
                  placeholder="Suburb/Postcode"
                  value={adviceForm.suburb}
                  onChange={handleAdviceChange}
                  className="border rounded p-3 w-full"
                />
              </div>
              <textarea
                name="message"
                rows={4}
                required
                value={adviceForm.message}
                onChange={handleAdviceChange}
                placeholder="Your question"
                className="w-full border rounded p-3"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdviceForm(false)}
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-6 py-2 rounded hover:bg-white hover:text-black border font-semibold text-lg"
                >
                  Send
                </button>
              </div>
            </form>
            <div className="text-xs text-gray-500 mt-4">
              Disclaimer: By clicking the 'Send Message' button you acknowledge you have read and agree to abide by the Auto Direct{" "}
              <a href="#" className="text-blue-600 underline">Privacy Policy</a>.
              When you use this enquiry form your contact details will be forwarded to the seller so they can contact you directly.
            </div>
          </div>
        </div>
      )}

      {/* Purchase Modal */}
      {showPurchaseForm && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm"
          onClick={() => setShowPurchaseForm(false)}
        >
          <div
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-4">Purchase Vehicle</h3>
            <form onSubmit={handlePurchaseSubmit} className="space-y-4">
              <input
                type="email"
                name="email"
                required
                value={purchaseForm.email}
                onChange={handlePurchaseChange}
                placeholder="Your email address"
                className="w-full border p-2 rounded"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowPurchaseForm(false)}
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-black text-white px-6 py-2 rounded hover:bg-white hover:text-black border font-semibold text-lg"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CarDetailPage;
