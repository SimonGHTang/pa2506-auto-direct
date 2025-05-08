import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ApproveVehiclesPage() {

  const navigate = useNavigate();

  const [pendingList, setPendingList] = useState([]);
  const [approvedList, setApprovedList] = useState([]);
  const [editingCarId, setEditingCarId] = useState(null);
  const [editData, setEditData] = useState({});
  const [newImage, setNewImage] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    const pending = JSON.parse(localStorage.getItem("pendingCars")) || [];
    const approved = JSON.parse(localStorage.getItem("cars")) || [];
    setPendingList(pending);
    setApprovedList(approved);
  }, []);

  const updateLocalStorage = (pending, approved) => {
    localStorage.setItem("pendingCars", JSON.stringify(pending));
    localStorage.setItem("cars", JSON.stringify(approved));
  };

  const handleApprove = (car) => {
    const updatedPending = pendingList.filter((c) => c.id !== car.id);
    const updatedApproved = [...approvedList, car];
    setPendingList(updatedPending);
    setApprovedList(updatedApproved);
    updateLocalStorage(updatedPending, updatedApproved);
    alert(`Approved: ${car.modelName || car.name}`);
  };

  const handleReject = (car) => {
    const updatedPending = pendingList.filter((c) => c.id !== car.id);
    setPendingList(updatedPending);
    updateLocalStorage(updatedPending, approvedList);
    alert(`Rejected: ${car.modelName || car.name}`);
  };

  const handleEdit = (car) => {
    setEditingCarId(car.id);
    setEditData({ ...car });
    setNewImage("");
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddImage = () => {
    if (newImage.trim()) {
      setEditData((prev) => ({
        ...prev,
        images: [...(prev.images || []), newImage.trim()],
      }));
      setNewImage("");
    }
  };

  const handleDeleteImage = (imgToDelete) => {
    setEditData((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img !== imgToDelete),
    }));
  };

  const handleSaveEdit = () => {
    const updatedPending = pendingList.map((car) =>
      car.id === editingCarId ? { ...editData, id: editingCarId } : car
    );
    setPendingList(updatedPending);
    updateLocalStorage(updatedPending, approvedList);
    setEditingCarId(null);
    alert("Car details updated.");
  };

  const allCars = [
    ...pendingList.map((car) => ({ ...car, status: "Pending" })),
    ...approvedList.map((car) => ({ ...car, status: "Approved" })),
  ];

  const filteredCars =
    filterStatus === "All"
      ? allCars
      : allCars.filter((car) => car.status === filterStatus);

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Vehicles</h2>

      {/* Filter + Add Vehicle Row */}
      <div className="mb-4 flex justify-between items-center">
        <div className="flex gap-3">
          {["All", "Pending", "Approved"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`text-sm px-4 py-2 rounded border hover:bg-gray-100 ${
                filterStatus === status ? "bg-gray-200 font-semibold" : ""
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Add Vehicle Button */}
        <button
          onClick={() => navigate("/add")}
          className="flex items-center gap-2 text-sm px-4 py-2 rounded border hover:bg-gray-100"
        >
          <span className="text-xl leading-none">＋</span> Add Vehicle
        </button>
      </div>

      {filteredCars.length === 0 ? (
        <p className="text-gray-500">No cars found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 px-4 font-medium">Model Name</th>
                <th className="py-3 px-4 font-medium">Make</th>
                <th className="py-3 px-4 font-medium">Price</th>
                <th className="py-3 px-4 font-medium">Transmission</th>
                <th className="py-3 px-4 font-medium">Body Type</th>
                <th className="py-3 px-4 font-medium">Colour</th>
                <th className="py-3 px-4 font-medium">Images</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCars.map((car) => (
                <tr
                  key={car.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  {editingCarId === car.id ? (
                    <>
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
                          name="make"
                          value={editData.make || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Make"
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
                          name="colour"
                          value={editData.colour || ""}
                          onChange={handleEditChange}
                          className="border p-1 w-full rounded text-sm"
                          placeholder="Colour"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {editData.images?.map((img, i) => (
                            <div key={i} className="relative">
                              <img
                                src={`../images/${img}`}
                                alt="Car"
                                className="w-14 h-10 object-cover rounded border"
                              />
                              <button
                                onClick={() => handleDeleteImage(img)}
                                className="absolute -top-1 -right-1 text-xs text-gray-500 hover:text-black"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="mt-2 flex gap-1">
                          <input
                            type="text"
                            placeholder="Add image filename"
                            value={newImage}
                            onChange={(e) => setNewImage(e.target.value)}
                            className="border p-1 rounded text-xs w-full"
                          />
                          <button
                            type="button"
                            onClick={handleAddImage}
                            className="text-xs border px-2 rounded hover:bg-gray-100"
                          >
                            Add
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4">{car.status}</td>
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
                      <td className="py-3 px-4">{car.modelName}</td>
                      <td className="py-3 px-4">{car.make}</td>
                      <td className="py-3 px-4">${car.price}</td>
                      <td className="py-3 px-4">{car.transmission}</td>
                      <td className="py-3 px-4">{car.bodyType}</td>
                      <td className="py-3 px-4">{car.colour}</td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          {car.images?.map((img, i) => (
                            <img
                              key={i}
                              src={`../images/${img}`}
                              alt="Car"
                              className="w-14 h-10 object-cover rounded border"
                            />
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4">{car.status}</td>
                      <td className="py-3 px-4 text-right flex gap-2">
                        {car.status === "Pending" && (
                          <>
                            <button
                              onClick={() => handleApprove(car)}
                              className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleReject(car)}
                              className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => handleEdit(car)}
                          className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                        >
                          Edit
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

export default ApproveVehiclesPage;
