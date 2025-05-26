import { useState, useEffect } from "react";
import { useParams } from "react-router";
import cars from "../data/carData";
import getImageUrl from "../components/getImageUrl";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Heart } from "lucide-react";

function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [images, setImages] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [dealerships, setDealerships] = useState([]);
  const userID = Cookies.get("auto-direct-userID");

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    time: "",
    customerNotes: "",
  });
  const [showAdviceForm, setShowAdviceForm] = useState(false);
  const [adviceForm, setAdviceForm] = useState({ message: "" });
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [purchaseForm, setPurchaseForm] = useState({ email: "" });

  const [favorites, setFavorites] = useState([]);
  const toggleFavorite = (carId) => {
    setFavorites((prev) =>
      prev.includes(carId)
        ? prev.filter((id) => id !== carId)
        : [...prev, carId]
    );
  };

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

  const priceFormat = new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
  }).format(car.price);

  const handlePrev = () =>
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const handleNext = () =>
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const handleThumbnailClick = (i) => setCurrentImageIndex(i);

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingForm((p) => ({ ...p, [name]: value }));
  };
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your test drive has been booked.");
    setBookingForm({ time: "", customerNotes: "" });
    setShowBookingForm(false);
  };

  const handleAdviceChange = (e) => {
    const { name, value } = e.target;
    setAdviceForm((p) => ({ ...p, [name]: value }));
  };
  const handleAdviceSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/vehicle/request-advice", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        requester: userID,
        vehicleID: id,
        description: adviceForm.message,
      }),
    });
    alert(`Thank you! Your request for advice on vehicle ${id} has been sent.`);
    setAdviceForm({ message: "" });
    setShowAdviceForm(false);
  };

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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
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
            <div className="bg-white/60 rounded-full p-2 m-4">←</div>
          </button>
          <button
            onClick={handleNext}
            className="absolute top-0 right-0 w-[10%] h-full flex items-center justify-end hover:bg-black/10 transition"
          >
            <div className="bg-white/60 rounded-full p-2 m-4">→</div>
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

        <div className="pt-4 space-y-4 text-left">
          <h2 className="text-4xl font-bold text-gray-900 flex items-center justify-between">
            <span>{`${car.makeName} ${car.modelName}`}</span>
            <button onClick={() => toggleFavorite(car.id)} className="p-2">
              <Heart
                className={`w-6 h-6 ${
                  favorites.includes(car.id) ? "text-red-600" : "text-gray-600"
                }`}
              />
            </button>
          </h2>
          <p className="text-md text-black">{car.description}</p>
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

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => setShowBookingForm(true)}
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 px-6 rounded-lg shadow-sm"
            >
              Book a Test Drive
            </button>
            <button
              onClick={() => setShowPurchaseForm(true)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg shadow-sm"
            >
              Purchase
            </button>
            <button
              onClick={() => setShowAdviceForm(true)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-6 rounded-lg shadow-sm"
            >
              Request Advice
            </button>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="p-6 bg-white">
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
    </div>
  );
}

export default CarDetailPage;
