import React, { useState } from "react";

function AddVehiclePage() {
  const [formData, setFormData] = useState({
    name: "",
    make: "",
    price: "",
    transmission: "",
    bodyType: "",
    images: [],
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      const imageNames = Array.from(files).map((file) => file.name);
      setFormData((prev) => ({ ...prev, images: imageNames }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCar = {
      id: Date.now(),
      ...formData,
    };

    const stored = JSON.parse(localStorage.getItem("pendingCars")) || [];
    stored.push(newCar);
    localStorage.setItem("pendingCars", JSON.stringify(stored));

    alert("Car added to pending list.");
    setFormData({
      name: "",
      make: "",
      price: "",
      transmission: "",
      bodyType: "",
      images: [],
    });

    // reset file input (manually since it's hidden)
    document.getElementById("image-upload").value = "";
  };

  return (
    <div className="max-w-xl mx-auto p-6 pt-15">
      <h2 className="text-3xl font-bold mb-6">Add New Vehicle</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Car Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="make"
          placeholder="Make"
          value={formData.make}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="price"
          placeholder="Price (e.g., $45000)"
          value={formData.price}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <select
          name="transmission"
          value={formData.transmission}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">Select Transmission</option>
          <option value="Automatic">Automatic</option>
          <option value="Manual">Manual</option>
        </select>

        <select
          name="bodyType"
          value={formData.bodyType}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">Select Body Type</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Hatchback">Hatchback</option>
          <option value="Ute">Ute</option>
        </select>

        {/* Styled file input */}
        <div className="w-full">
          <label className="block mb-2 text-sm font-medium text-gray-700">
            Upload Images
          </label>
          <div className="flex items-center gap-4">
            <label
              htmlFor="image-upload"
              className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition"
            >
              Choose Files
            </label>
            <span className="text-sm text-gray-600">
              {formData.images.length > 0
                ? `${formData.images.length} file(s) selected`
                : "No files chosen"}
            </span>
          </div>
          <input
            id="image-upload"
            type="file"
            name="images"
            multiple
            onChange={handleChange}
            className="hidden"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white text-lg font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition shadow-md"
        >
          Add Vehicle
        </button>
      </form>
    </div>
  );
}

export default AddVehiclePage;
