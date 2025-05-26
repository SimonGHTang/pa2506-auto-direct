import React, { useState, useEffect } from "react";

function ManageDealershipsPage() {
  // State for all dealerships
  const [dealerships, setDealerships] = useState([]);

  // State for tracking which dealership is being edited
  const [editingId, setEditingId] = useState(null);

  // State for storing editable dealership data
  const [editData, setEditData] = useState({
    dealerName: "",
    location: "",
  });

  // Toggle for showing the "Add Dealership" modal
  const [showAddDealerForm, setShowAddDealerForm] = useState(false);

  // Form data for adding a new dealership
  const [addDealerForm, setAddDealerForm] = useState({
    dealerName: "",
    streetNo: "",
    streetName: "",
    suburb: "",
    postcode: "",
    longitude: "",
    latitude: "",
    manufacturerID: "",
  });

  // Fetch all dealerships from the backend on component load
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

  // Load dealerships on initial render
  useEffect(() => {
    fetchDealerships();
  }, []);

  // Prepare selected dealership data for editing
  const handleEdit = (dealership) => {
    setEditingId(dealership.dealerID);
    setEditData({
      dealerName: dealership.dealerName,
      location: `${dealership.streetNo} ${dealership.streetName}, ${dealership.suburb}`,
    });
  };

  // Handle input changes while editing
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  // Save updated dealership data
  const handleSaveEdit = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/manage-dealerships/update/${editingId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: editData.dealerName,
            location: editData.location,
          }),
        }
      );

      if (response.ok) {
        // Update the dealership list with new values
        setDealerships((prev) =>
          prev.map((d) =>
            d.dealerID === editingId ? { ...d, ...editData } : d
          )
        );
        setEditingId(null);
      } else {
        alert("Error updating dealership");
      }
    } catch (error) {
      console.error("Error updating dealership:", error);
      alert("Error updating dealership");
    }
  };

  // Cancel edit mode
  const handleCancelEdit = () => {
    setEditingId(null);
  };

  // Submit a new dealership to the backend
  const handleAddDealer = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/manage-dealerships/add",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(addDealerForm),
        }
      );

      if (response.ok) {
        await fetchDealerships(); // refresh list
        setShowAddDealerForm(false); // close modal
        setAddDealerForm({
          dealerName: "",
          streetNo: "",
          streetName: "",
          suburb: "",
          postcode: "",
          longitude: "",
          latitude: "",
          manufacturerID: "",
        });
        alert("Dealership added successfully!");
      } else {
        alert("Error adding dealership");
      }
    } catch (error) {
      console.error("Error adding dealership:", error);
      alert("Error adding dealership");
    }
  };

  // Delete a dealership by ID
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this dealership?")) {
      try {
        const response = await fetch(
          `http://localhost:3000/manage-dealerships/delete/${id}`,
          { method: "DELETE" }
        );

        if (response.ok) {
          // Remove from local state
          setDealerships(dealerships.filter((d) => d.dealerID !== id));
          if (editingId === id) setEditingId(null);
        } else {
          alert("Error deleting dealership");
        }
      } catch (error) {
        console.error("Error deleting dealership:", error);
        alert("Error deleting dealership");
      }
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Manage Dealerships
      </h2>

      {/* Add button */}
      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setShowAddDealerForm(true)}
          className="flex items-center gap-2 text-sm px-4 py-2 rounded border hover:bg-gray-100"
        >
          <span className="text-xl leading-none">＋</span> Add Dealership
        </button>
      </div>

      {/* Dealership Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm text-gray-700">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Location</th>
              <th className="py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {dealerships.map((d) => (
              <tr
                key={d.dealerID}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                {editingId === d.dealerID ? (
                  <>
                    {/* Edit mode inputs */}
                    <td className="py-3 px-4">
                      <input
                        name="dealerName"
                        value={editData.dealerName}
                        onChange={handleEditChange}
                        className="border p-1 w-full rounded text-sm"
                        placeholder="Name"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <input
                        name="location"
                        value={editData.location}
                        onChange={handleEditChange}
                        className="border p-1 w-full rounded text-sm"
                        placeholder="Location"
                      />
                    </td>
                    <td className="py-3 px-4 flex gap-2">
                      <button
                        onClick={handleSaveEdit}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    {/* Normal mode display */}
                    <td className="py-3 px-4">{d.dealerName}</td>
                    <td className="py-3 px-4">{`${d.streetNo} ${d.streetName}, ${d.suburb}`}</td>
                    <td className="py-3 px-4 flex gap-2">
                      <button
                        onClick={() => handleEdit(d)}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(d.dealerID)}
                        className="text-sm border px-3 py-1 rounded text-red-600 hover:bg-gray-100"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Dealership Modal */}
      {showAddDealerForm && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm"
          onClick={() => setShowAddDealerForm(false)}
        >
          <div
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Add New Dealership</h3>

            {/* Input fields for new dealer */}
            {[
              "dealerName",
              "streetNo",
              "streetName",
              "suburb",
              "postcode",
              "longitude",
              "latitude",
            ].map((field) => (
              <input
                key={field}
                name={field}
                value={addDealerForm[field]}
                onChange={(e) =>
                  setAddDealerForm({
                    ...addDealerForm,
                    [field]: e.target.value,
                  })
                }
                placeholder={field.replace(/([A-Z])/g, " $1")}
                className="w-full mb-3 border p-2 rounded"
              />
            ))}

            {/* Manufacturer dropdown */}
            <select
              name="manufacturerID"
              value={addDealerForm.manufacturerID}
              onChange={(e) =>
                setAddDealerForm({
                  ...addDealerForm,
                  manufacturerID: e.target.value.trim(),
                })
              }
              className="w-full mb-4 border p-2 rounded"
              required
            >
              <option value="">Select Manufacturer</option>
              <option value="5444c7e1-4e87-48d2-9adf-45430fa3ceb0">
                Fake Motors PTY LTD
              </option>
              <option value="61332e03-d464-4db7-ae9d-1e7020bb7c47">
                Test Motors PTY LTD
              </option>
            </select>

            {/* Help message for Lat/Long */}
            <h4 className="text-sm text-gray-700 mb-4">
              If you need help filling out Long and Lat, visit{" "}
              <a
                href="https://www.openstreetmap.org/"
                className="text-blue-600 hover:text-blue-800 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenStreetMap
              </a>
              .
            </h4>

            {/* Modal buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddDealerForm(false)}
                className="px-4 py-2 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddDealer}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageDealershipsPage;
