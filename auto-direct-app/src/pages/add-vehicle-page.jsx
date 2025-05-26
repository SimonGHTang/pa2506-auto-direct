import { useState, useEffect, useCallback } from "react";
import { useDropzone } from 'react-dropzone';
import Sortable from "react-sortablejs"; 
import Dropzone from '../components/Dropzone';

const AddVehiclePage = () => {
  const [formData, setFormData] = useState({
    makeName: "",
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
  const [makes, setmakesData] = useState([]);

  // handleChange will get the form data and plug it into JSON above
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  // same as handleChange but for files
  const handleFileChange = (e) => {
    setFormData({ ...formData, images: e.target.files });
  };

  // handleSubmit that handles clicking Register and passing to the API
  const handleSubmit = async (e) => {
    e.preventDefault();

    // multer requires multipart/form-data so that we can send both text and files to our API

    const submittedData = new FormData();
    
    // Add the singular inputs 

    for (const key in formData) {
      if (key !== "images") {
        submittedData.append(key, formData[key]);
      }
    }

    // Add the file inputs - which may included multiple

    for (const file of formData.images) {
      submittedData.append("images", file);
    }
    
    try {
      const response = await fetch('http://localhost:3000/vehicle/add-vehicle', {
        method: 'POST',
        //headers: { 'Content-Type': 'application/json' },
        body: submittedData,
      });

      const result = await response.json();
      console.log('Server response:', result);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  useEffect(() => {
	fetch('http://localhost:3000/vehicle/makes')
	.then((res) => { return res.json() })
	.then((data) => {
		let makesData = [ '', ...data.makes ];
		setmakesData(makesData);
	});
  }, [])

  return (
    <div className="max-w-xl mx-auto p-6 pt-15">
      <h2 className="text-3xl font-bold mb-6">Add New Vehicle</h2>
      <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
        <select
        /*
        * This input will eventually need to detect the Manufacturer and then present
        * a dropdown list of their available Makes
        */
          type="text"
          name="makeName"
          placeholder="Select Make Name"
          value={formData.makeName}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        >
			{ makes.length > 0 ? makes.map((make, i) => {return <option value={make.makeName} key={i}>{make.makeName}</option>}) : <></>}
		</select>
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
          <Dropzone className='p-16 mt-10 border border-neutral-200'/>
          {/*}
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
            onChange={handleFileChange}
            className="hidden"
          />
          */}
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
