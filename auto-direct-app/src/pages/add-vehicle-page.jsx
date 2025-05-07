import React, { useState } from "react";

const AddVehiclePage = () => {
  const [formData, setFormData] = useState({
    make: "",
    modelName: "",
    bodyType: "",
    fuelType: "",
    driveType: "",
    cylinders: "",
    doors: "",
    transmission: "",
    colour: "",
    price: "",
    description: "",
    images: [],
  });

  /*
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "images") {
      const imageNames = Array.from(files).map((file) => file.name);
      setFormData((prev) => ({ ...prev, images: imageNames }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };
  */

  /*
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
      bodyType: "",
      fuelType: "",
      driveType: "",
      cylinders: "",
      doors: "",
      transmission: "",
      colour: "",
      price: "",
      description: "",
      images: [],
    });

    // reset file input (manually since it's hidden)
    document.getElementById("image-upload").value = "";
  };
  */

  // handleChange will get the form data and plug it into JSON above
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handleSubmit that handles clicking Register and passing to the API
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/vehicle/add-vehicle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log('Server response:', result);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };


  return (
    <div className="max-w-xl mx-auto p-6 pt-15">
      <h2 className="text-3xl font-bold mb-6">Add New Vehicle</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
        /*
        * This input will eventually need to detect the Manufacturer and then present
        * a dropdown list of their available Makes
        */
          type="text"
          name="make"
          placeholder="Make - Enter 1 for now"
          value={formData.make}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="modelName"
          placeholder="Model Name"
          value={formData.modelName}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />
        <select
          name="bodyType"
          value={formData.bodyType}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">Select Body Type</option>
          <option value="Cab Chassis">Cab Chassis</option>
          <option value="Convertible">Convertible</option>
          <option value="Coupe">Coupe</option>
          <option value="Hatchback">Hatchback</option>
          <option value="Sedan">Sedan</option>
          <option value="SUV">SUV</option>
          <option value="Ute">Ute</option>
          <option value="Van">Van</option>
          <option value="Wagon">Wagon</option>
        </select>
        <select
          name="fuelType"
          value={formData.fuelType}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">Select Fuel Type</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Petrol">Petrol</option>
        </select>
        <select
          name="driveType"
          value={formData.driveType}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">Select Drive Type</option>
          <option value="4x2">4x2</option>
          <option value="4x4">4x4</option>
          <option value="Front Wheel Drive">Front Wheel Drive</option>
          <option value="Rear Wheel Drive">Rear Wheel Drive</option>
        </select>
        <input
          type="number"
          name="cylinders"
          placeholder="Cylinders (e.g. 4)"
          value={formData.cylinders}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          type="number"
          name="doors"
          placeholder="Doors (e.g. 4)"
          value={formData.doors}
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
          name="colour"
          value={formData.colour}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
          <option value="">Select Colour</option>
          <option value="Black">Black</option>
          <option value="Blue">Blue</option>
          <option value="Gold">Gold</option>
          <option value="Green">Green</option>
          <option value="Grey">Grey</option>
          <option value="Orange">Orange</option>
          <option value="Red">Red</option>
          <option value="Silver">Silver</option>
          <option value="White">White</option>
          <option value="Yellow">Yellow</option>
        </select>
        <input
          type="number"
          step="0.01"
          name="price"
          placeholder="Price (e.g., $45000.00)"
          value={formData.price}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />
        <input
          type="text"
          name="description"
          placeholder="Enter additional information about the vehicle"
          value={formData.description}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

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
