import React, { useEffect, useState } from "react";

function ApproveVehiclesPage() {
  //state to truck pending and approved car lists
  const [pendingList, setPendingList] = useState([]);
  //states for editing car 
  const [approvedList, setApprovedList] = useState([]);
  const [editingCarId, setEditingCarId] = useState(null);
  const [editData, setEditData] = useState({});
  const [newImage, setNewImage] = useState("");
  // load pendning and approved cars from local storage, this is used for now while the backend is beining developed 
  useEffect(() => {
    const pending = JSON.parse(localStorage.getItem("pendingCars")) || [];
    const approved = JSON.parse(localStorage.getItem("cars")) || [];
    setPendingList(pending);
    setApprovedList(approved);
  }, []);
  // save both lists to localstorage
  const updateLocalStorage = (pending, approved) => {
    localStorage.setItem("pendingCars", JSON.stringify(pending));
    localStorage.setItem("cars", JSON.stringify(approved));
  };
  // approve a ca, moving it from pending to approved 
  const handleApprove = (car) => {
    const updatedPending = pendingList.filter(c => c.id !== car.id);
    const updatedApproved = [...approvedList, car];
    setPendingList(updatedPending);
    setApprovedList(updatedApproved);
    updateLocalStorage(updatedPending, updatedApproved);
    alert(`Approved: ${car.modelName || car.name}`);
  };
  // Reject a car: remove it from pending
  const handleReject = (car) => {
    const updatedPending = pendingList.filter(c => c.id !== car.id);
    setPendingList(updatedPending);
    updateLocalStorage(updatedPending, approvedList);
    alert(`Rejected: ${car.modelName || car.name}`);
  };
  // Start editing a specific car
  const handleEdit = (car) => {
    setEditingCarId(car.id);
    setEditData({ ...car });
    setNewImage("");
  };
  // Update form input values for editing
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };
  // Add a new image filename to the car being edited
  const handleAddImage = () => {
    if (newImage.trim()) {
      setEditData(prev => ({
        ...prev,
        images: [...(prev.images || []), newImage.trim()]
      }));
      setNewImage("");
    }
  };
  // Remove an image from the car being edited
  const handleDeleteImage = (imgToDelete) => {
    setEditData(prev => ({
      ...prev,
      images: prev.images.filter(img => img !== imgToDelete)
    }));
  };
  // Save the edited car back into the pending list
  const handleSaveEdit = () => {
    const updatedPending = pendingList.map(car =>
      car.id === editingCarId ? { ...editData, id: editingCarId } : car
    );
    setPendingList(updatedPending);
    updateLocalStorage(updatedPending, approvedList);
    setEditingCarId(null);
    alert("Car details updated.");
  };

  return (
    <div className="p-8 max-w-6xl mx-auto pt-15">
      <h2 className="text-3xl font-bold mb-6">Approve Pending Vehicles</h2>
      {pendingList.length === 0 ? (
        <p>No pending cars to review.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pendingList.map((car) => (
            <div key={car.id} className="border p-4 rounded shadow-sm bg-white">
              {editingCarId === car.id ? (
                <>
                  <input name="modelName" value={editData.modelName || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Model Name" />
                  <input name="make" value={editData.make || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Make" />
                  <input name="price" value={editData.price || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Price" />
                  <input name="transmission" value={editData.transmission || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Transmission" />
                  <input name="bodyType" value={editData.bodyType || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Body Type" />
                  <input name="colour" value={editData.colour || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Colour" />
                  <textarea name="description" value={editData.description || ""} onChange={handleEditChange} className="w-full border p-2 mb-2 rounded" placeholder="Description" />

                  {/* Image list with delete buttons */}
                  {editData.images?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {editData.images.map((img, i) => (
                        <div key={i} className="relative">
                          <img src={`../images/${img}`} alt="Car" className="w-20 h-14 object-cover rounded" />
                          <button onClick={() => handleDeleteImage(img)} className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center hover:bg-red-700">×</button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add new image by filename */}
                  <div className="flex mt-3 gap-2">
                    <input
                      type="text"
                      placeholder="Add image filename"
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      className="flex-1 border p-2 rounded"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Add
                    </button>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button onClick={handleSaveEdit} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
                    <button onClick={() => setEditingCarId(null)} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold">{car.modelName || car.name}</h3>
                  <p>Make: {car.make}</p>
                  <p>Price: {car.price}</p>
                  <p>Transmission: {car.transmission}</p>
                  <p>Body Type: {car.bodyType}</p>
                  <p>Colour: {car.colour}</p>
                  <p>Description: {car.description}</p>
                  {car.images?.length > 0 && (
                    <div className="flex gap-2 mt-2">
                      {car.images.map((img, i) => (
                        <img key={i} src={`../images/${img}`} alt="Car" className="w-20 h-14 object-cover rounded" />
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex gap-3 flex-wrap">
                    <button onClick={() => handleApprove(car)} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Approve</button>
                    <button onClick={() => handleReject(car)} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Reject</button>
                    <button onClick={() => handleEdit(car)} className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">Edit</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ApproveVehiclesPage;
