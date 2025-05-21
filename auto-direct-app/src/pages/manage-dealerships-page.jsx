import React, { useState } from "react";

function ManageDealershipsPage() {
  const [dealerships, setDealerships] = useState([
    { id: 1, name: "Toyota", location: "Castle hill", status: "Active" },
    {
      id: 2,
      name: "Honda",
      location: "Chatswood",
      status: "Inactive",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    location: "",
    status: "Active",
  });

  const [showAddDealerForm, setShowAddDealerForm] = useState(false);
  const [addDealerForm, setAddDealerForm] = useState({
    dealerName: "",
    streetNo: "",
    streetName: "",
    suburb: "",
    postcode: "",
  });

  const handleEdit = (dealership) => {
    setEditingId(dealership.id);
    setEditData({ ...dealership });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = () => {
    setDealerships((prev) =>
      prev.map((d) => (d.id === editingId ? { ...editData } : d))
    );
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  /* Elwin's original Add a Dealer

  const handleAdd = () => {
    const newId = Date.now();
    setDealerships([
      ...dealerships,
      { id: newId, name: "", location: "", status: "Active" },
    ]);
    setEditingId(newId);
    setEditData({ name: "", location: "", status: "Active" });
  };

  */

  const handleAddDealer = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/manage-dealerships/add",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(),
        }
      );

      setShowAddDealerForm(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = (id) => {
    setDealerships(dealerships.filter((d) => d.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const filteredDealerships =
    filterStatus === "All"
      ? dealerships
      : dealerships.filter((d) => d.status === filterStatus);

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Manage Dealerships
      </h2>

      {/* Filter + Add Dealership Row */}
      <div className="mb-4 flex justify-between items-center">
        <div className="flex gap-3">
          {["All", "Active", "Inactive"].map((status) => (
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
        <div className="flex gap-3">
          <button
            onClick={() => setShowAddDealerForm(true)}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded border hover:bg-gray-100"
          >
            <span className="text-xl leading-none">＋</span> Add Dealership
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm text-gray-700">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="py-3 px-4 font-medium">Name</th>
              <th className="py-3 px-4 font-medium">Location</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-4 font-medium text-middle">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDealerships.map((d) => (
              <tr
                key={d.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                {editingId === d.id ? (
                  <>
                    <td className="py-3 px-4">
                      <input
                        name="name"
                        value={editData.name}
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
                    <td className="py-3 px-4">
                      <select
                        name="status"
                        value={editData.status}
                        onChange={handleEditChange}
                        className="border p-1 w-full rounded text-sm"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </td>
                    <td className="py-3 px-4 text-right flex gap-2">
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
                    <td className="py-3 px-4">{d.name}</td>
                    <td className="py-3 px-4">{d.location}</td>
                    <td className="py-3 px-4">{d.status}</td>
                    <td className="py-3 px-4 text-right flex gap-2">
                      <button
                        onClick={() => handleEdit(d)}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(d.id)}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-100 text-red-600"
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

      {/*Pop-up for Add Dealer form*/}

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
              name="name"
              value={addDealerForm.dealerName}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, name: e.target.value })
              }
              placeholder="Dealership Name"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="streetno"
              value={addDealerForm.streetNo}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, location: e.target.value })
              }
              placeholder="Street Number"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="streetname"
              value={addDealerForm.streetName}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, location: e.target.value })
              }
              placeholder="Street Name"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="suburb"
              value={addDealerForm.suburb}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, location: e.target.value })
              }
              placeholder="Suburb"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="postcode"
              value={addDealerForm.postcode}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, location: e.target.value })
              }
              placeholder="Postcode"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="Longitude"
              value={addDealerForm.postcode}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, location: e.target.value })
              }
              placeholder="Longitude"
              className="w-full mb-3 border p-2 rounded"
            />
            <input
              name="Latitude"
              value={addDealerForm.postcode}
              onChange={(e) =>
                setAddDealerForm({ ...addDealerForm, location: e.target.value })
              }
              placeholder="Latitude"
              className="w-full mb-3 border p-2 rounded"
            />
            <h4 className="text-lg font-semibold mb-4">
              If you need help filling out Long and Lat visit{" "}
              <a
                href="https://www.openstreetmap.org/"
                className="text-blue-600 hover:text-blue-800 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                OpenStreetMap
              </a>{" "}
              for help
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
