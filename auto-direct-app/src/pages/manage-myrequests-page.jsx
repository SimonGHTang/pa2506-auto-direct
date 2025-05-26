import React, { useEffect, useState } from "react";

function MyAdviceRequestsPage({ token }) {
  const [requests, setRequests] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ carModel: "", message: "" });

  // Fetch data on mount
  useEffect(() => {
    // fetch("http://localhost:3000/advice/my-requests", {
    //   headers: { Authorization: token },
    // })
    //   .then((res) => res.json())
    //   .then((data) => setRequests(data.requests))
    //   .catch((err) => console.error("Failed to fetch advice requests:", err));
  }, [token]);

  const handleEdit = (request) => {
    setEditingId(request.id);
    setEditData({ carModel: request.carModel, message: request.message });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = () => {
    fetch(`http://localhost:3000/advice/my-requests/${editingId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(editData),
    })
      .then(() => {
        setRequests((prev) =>
          prev.map((r) => (r.id === editingId ? { ...r, ...editData } : r))
        );
        setEditingId(null);
      })
      .catch((err) => console.error("Update failed:", err));
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:3000/advice/my-requests/${id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    })
      .then(() => setRequests((prev) => prev.filter((r) => r.id !== id)))
      .catch((err) => console.error("Delete failed:", err));
  };

  const filteredRequests =
    filterStatus === "All"
      ? requests
      : requests.filter((r) => r.status === filterStatus);

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        My Advice Requests
      </h2>

      {/* Filter Tabs */}
      <div className="mb-4 flex gap-3">
        {["All", "Pending", "Resolved", "Rejected"].map((status) => (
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

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-left text-sm text-gray-700">
          <thead>
            <tr className="border-b border-gray-300">
              <th className="py-3 px-4 font-medium">Car Model</th>
              <th className="py-3 px-4 font-medium">Message</th>
              <th className="py-3 px-4 font-medium">Submitted</th>
              <th className="py-3 px-4 font-medium">Status</th>
              <th className="py-3 px-4 font-medium text-middle">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map((r) => (
              <tr
                key={r.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                {editingId === r.id ? (
                  <>
                    <td className="py-3 px-4">
                      <input
                        name="carModel"
                        value={editData.carModel}
                        onChange={handleEditChange}
                        className="border p-1 w-full rounded text-sm"
                        placeholder="Car Model"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <textarea
                        name="message"
                        value={editData.message}
                        onChange={handleEditChange}
                        className="border p-1 w-full rounded text-sm"
                        placeholder="Message"
                      />
                    </td>
                    <td className="py-3 px-4">
                      {new Date(r.submittedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">{r.status}</td>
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
                    <td className="py-3 px-4">{r.carModel}</td>
                    <td className="py-3 px-4">{r.message}</td>
                    <td className="py-3 px-4">
                      {new Date(r.submittedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">{r.status}</td>
                    <td className="py-3 px-4 text-right flex gap-2">
                      <button
                        onClick={() => handleEdit(r)}
                        className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(r.id)}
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

export default MyAdviceRequestsPage;
