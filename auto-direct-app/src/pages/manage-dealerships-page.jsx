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

  const handleAdd = () => {
    const newId = Date.now();
    setDealerships([
      ...dealerships,
      { id: newId, name: "", location: "", status: "Active" },
    ]);
    setEditingId(newId);
    setEditData({ name: "", location: "", status: "Active" });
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
            onClick={handleAdd}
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
    </div>
  );
}

export default ManageDealershipsPage;
