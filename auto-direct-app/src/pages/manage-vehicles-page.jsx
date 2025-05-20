import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ManageVehiclesPage() {
  const navigate = useNavigate();
  const [cars, setCars] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [editingCarId, setEditingCarId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    fetch("http://localhost:3000/vehicle/manage-vehicles")
      .then((res) => res.json())
      .then((data) => setCars(data))
      .catch((err) => console.error("Error fetching cars:", err));
  }, []);

  const handleSearch = () => {
    console.log("Searching") // placeholder
  }

  const handleEdit = (car) => {
    setEditingCarId(car.vehicleID);
    setEditData({ ...car });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = () => { // placehodldr for editing a vehicle
    setEditingCarId(null);
  };

  const handleApprove = async (car) => { // placeholder for approving vehicle
    console.log("Approving:", car);
    try {
      const response = await fetch(`http://localhost:3000/vehicle/manage-vehicles/approve/${car.vehicleID}`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error("Unable to approve vehicle");
      }

      const result = response.json();
      console.log('Server response:', result);
      window.location.reload();
    } catch (error) {
      console.error('Error approving:', error);
    }
  };

  const handleReject = async (car) => { //placeholder for rejecting vehicle
    console.log("Rejecting:", car);
        try {
      const response = await fetch(`http://localhost:3000/vehicle/manage-vehicles/reject/${car.vehicleID}`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error("Unable to reject vehicle");
      }

      const result = response.json();
      console.log('Server response:', result);
      window.location.reload();
    } catch (error) {
      console.error('Error rejecting:', error);
    }
  };

const handleDelete = async (car) => { //placeholder for deleting vehicle
    console.log("Deleting:", car);
        try {
      const response = await fetch(`http://localhost:3000/vehicle/manage-vehicles/delete/${car.vehicleID}`, {
        method: 'POST'
      });

      if (!response.ok) {
        throw new Error("Unable to delete vehicle");
      }

      const result = response.json();
      console.log('Server response:', result);
      window.location.reload();
    } catch (error) {
      console.error('Error deleting:', error);
    }
  };

  const filteredCars =
    filterStatus === "All"
      ? cars
      : cars?.filter((car) => car.approvalStatus === filterStatus);

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Manage Vehicles
      </h2>

      {/* Filter + Search + Add Vehicle Row */}
      <div className="mb-4 flex justify-between items-center">
        <div className="flex gap-3">
          {["All", "Pending Approval", "Approved", "Denied"].map((approvalStatus) => (
            <button
              key={approvalStatus}
              onClick={() => setFilterStatus(approvalStatus)}
              className={`text-sm px-4 py-2 rounded border hover:bg-gray-100 ${
                filterStatus === approvalStatus ? "bg-gray-200 font-semibold" : ""
              }`}
            >
              {approvalStatus}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
            <input
                type="text"
                placeholder="Search Vehicles"
                value=""
                onChange={handleSearch()}
                className="flex items-center gap-2 text-sm px-4 py-2 rounded border hover:bg-gray-100"
            />
            <button
            onClick={() => navigate("/add-vehicle")}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded border hover:bg-gray-100"
            >
            <span className="text-xl leading-none">＋</span> Add Vehicle
            </button>
        </div>
      </div>

      {cars === null ? (
        <p>Loading...</p>
      ) : filteredCars.length === 0 ? (
        <p className="text-gray-500">No cars found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 px-4 font-medium">Make</th>                
                <th className="py-3 px-4 font-medium">Model Name</th>
                <th className="py-3 px-4 font-medium">Price</th>
                <th className="py-3 px-4 font-medium">Transmission</th>
                <th className="py-3 px-4 font-medium">Body Type</th>
                <th className="py-3 px-4 font-medium">Fuel</th>
                <th className="py-3 px-4 font-medium">Drive Type</th>
                <th className="py-3 px-4 font-medium">Cylinders</th>
                <th className="py-3 px-4 font-medium">Doors</th>
                <th className="py-3 px-4 font-medium">Colour</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-middle">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCars.map((car) => (
                <tr
                  key={car.vehicleID}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  {editingCarId === car.vehicleID ? (
                    <>
                      <td className="py-3 px-4">
                        <input
                          name="make"
                          value={editData.make || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Make"
                        />
                      </td>                    
                      <td className="py-3 px-4">
                        <input
                          name="modelName"
                          value={editData.modelName || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Model Name"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="price"
                          value={editData.price || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Price"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="transmission"
                          value={editData.transmission || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Transmission"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="bodyType"
                          value={editData.bodyType || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Body Type"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="fuel"
                          value={editData.fuel || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Fuel"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="driveType"
                          value={editData.driveType || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Drive Type"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="cylinders"
                          value={editData.cylinders || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Cylinders"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="doors"
                          value={editData.doors || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Doors"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          name="colour"
                          value={editData.colour || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Colour"
                        />
                      </td>
                      <td className="py-3 px-4">{car.approvalStatus}</td>
                      <td className="py-3 px-4 text-right flex gap-2">
                        <button
                          onClick={handleSaveEdit}
                          className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingCarId(null)}
                          className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-3 px-4">{car.makeName}</td>                    
                      <td className="py-3 px-4">{car.modelName}</td>
                      <td className="py-3 px-4">${car.price}</td>
                      <td className="py-3 px-4">{car.transmission}</td>
                      <td className="py-3 px-4">{car.bodyType}</td>
                      <td className="py-3 px-4">{car.fuel}</td>
                      <td className="py-3 px-4">{car.driveType}</td>
                      <td className="py-3 px-4">{car.cylinders}</td>
                      <td className="py-3 px-4">{car.doors}</td>
                      <td className="py-3 px-4">{car.colour}</td>
                      <td className="py-3 px-4">{car.approvalStatus}</td>
                      <td className="py-3 px-4 text-right flex items-center gap-2">
                        {car.approvalStatus === "Pending Approval" && (
                          <>
                            <button
                              onClick={() => handleApprove(car)}
                              className="hover:bg-gray-100"
                            >
                            <img
                                src="http://localhost:5173/src/images/approve_icon.png"
                                alt="Approve Vehicle"
                                title="Approve Vehicle"
                                className="w-6 h-6"
                            />
                            </button>
                            <button
                              onClick={() => handleReject(car)}
                              className="hover:bg-gray-100"
                            >
                            <img
                                src="http://localhost:5173/src/images/reject_icon.png"
                                alt="Reject Vehicle"
                                title="Reject Vehicle"
                                className="w-6 h-6"
                            />
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleEdit(car)}
                          className="hover:bg-gray-100"
                        >
                        <img
                            src="http://localhost:5173/src/images/edit_icon.png"
                            alt="Edit Vehicle"
                            title="Edit Vehicle"
                            className="w-6 h-6"
                        />
                        </button>
                        <button
                          onClick={() => handleDelete(car)}
                          className="hover:bg-gray-100"
                        >
                        <img
                            src="http://localhost:5173/src/images/delete_icon.png"
                            alt="Delete Vehicle"
                            title="Delete Vehicle"
                            className="w-6 h-6"
                        />
                        </button>                        
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageVehiclesPage;

