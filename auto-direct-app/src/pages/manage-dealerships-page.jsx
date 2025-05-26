import React, { useState, useEffect } from "react";

function ManageDealershipsPage() {
  const [dealerships, setDealerships] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    dealerName: "",
    location: "",
  });

  const [showAddDealerForm, setShowAddDealerForm] = useState(false);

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
    fetchDealerships();
  }, []);

  const handleEdit = (dealership) => {
    setEditingId(dealership.dealerID);
    setEditData({
      dealerName: dealership.dealerName,
      location: `${dealership.streetNo} ${dealership.streetName}, ${dealership.suburb}`,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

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

  const handleCancelEdit = () => {
    setEditingId(null);
  };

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
        await fetchDealerships();
        setShowAddDealerForm(false);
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

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this dealership?")) {
      try {
        const response = await fetch(
          `http://localhost:3000/manage-dealerships/delete/${id}`,
          {
            method: "DELETE",
          }
        );

        if (response.ok) {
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

      <div className="mb-4 flex justify-end">
        <button
          onClick={() => setShowAddDealerForm(true)}
          className="flex items-center gap-2 text-sm px-4 py-2 rounded border hover:bg-gray-100"
        >
          <span className="text-xl leading-none">＋</span> Add Dealership
        </button>
      </div>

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
                    <td className="py-3 px-4">{d.dealerName}</td>
                    <td className="py-3 px-4">
                      {`${d.streetNo} ${d.streetName}, ${d.suburb}`}
                    </td>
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

            <input
              name="dealerName"
              value={addDealerForm.dealerName}
              onChange={(e) =>
                setAddDealerForm({
                  ...addDealerForm,
                  dealerName: e.target.value,
                })
              }
              placeholder="Dealership Name"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="streetNo"
              value={addDealerForm.streetNo}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, streetNo: e.target.value })
              }
              placeholder="Street Number"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="streetName"
              value={addDealerForm.streetName}
              onChange={(e) =>
                setAddDealerForm({
                  ...addDealerForm,
                  streetName: e.target.value,
                })
              }
              placeholder="Street Name"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="suburb"
              value={addDealerForm.suburb}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, suburb: e.target.value })
              }
              placeholder="Suburb"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="postcode"
              value={addDealerForm.postcode}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, postcode: e.target.value })
              }
              placeholder="Postcode"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="longitude"
              value={addDealerForm.longitude}
              onChange={(e) =>
                setAddDealerForm({
                  ...addDealerForm,
                  longitude: e.target.value,
                })
              }
              placeholder="Longitude"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="latitude"
              value={addDealerForm.latitude}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, latitude: e.target.value })
              }
              placeholder="Latitude"
              className="w-full mb-3 border p-2 rounded"
            />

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
