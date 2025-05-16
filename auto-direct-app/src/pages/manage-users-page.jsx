import React, { useEffect, useState } from "react";

function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [filterRole, setFilterRole] = useState("All");
  const [editingUserId, setEditingUserId] = useState(null);
  const [editedUser, setEditedUser] = useState({});

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("userList")) || [
      {
        id: 1,
        name: "Eliza Stone",
        email: "eliza@example.com",
        role: "Admin",
        status: "Active",
        createdAt: "2025-04-21T09:15:00Z",
      },
      {
        id: 2,
        name: "Tom Hardy",
        email: "tom@example.com",
        role: "Customer",
        status: "Active",
        createdAt: "2025-05-01T11:00:00Z",
      },
    ];
    setUsers(storedUsers);
  }, []);

  const updateLocalStorage = (updated) => {
    localStorage.setItem("userList", JSON.stringify(updated));
  };

  const handleEditClick = (user) => {
    setEditingUserId(user.id);
    setEditedUser(user);
  };

  const handleSaveClick = () => {
    const updatedUsers = users.map((u) =>
      u.id === editingUserId ? editedUser : u
    );
    setUsers(updatedUsers);
    updateLocalStorage(updatedUsers);
    setEditingUserId(null);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );
    if (!confirmed) return;
    const updatedUsers = users.filter((u) => u.id !== id);
    setUsers(updatedUsers);
    updateLocalStorage(updatedUsers);
  };

  const filteredUsers =
    filterRole === "All" ? users : users.filter((u) => u.role === filterRole);

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Users</h2>

      <div className="mb-4 flex gap-3">
        {["All", "Admin", "Customer"].map((role) => (
          <button
            key={role}
            onClick={() => setFilterRole(role)}
            className={`text-sm px-4 py-2 rounded border hover:bg-gray-100 ${
              filterRole === role ? "bg-gray-200 font-semibold" : ""
            }`}
          >
            {role}
          </button>
        ))}
      </div>

      {filteredUsers.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Role</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Created</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  {editingUserId === user.id ? (
                    <>
                      <td className="py-3 px-4">
                        <input
                          value={editedUser.name}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              name: e.target.value,
                            })
                          }
                          className="border px-2 py-1 rounded w-full"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <input
                          value={editedUser.email}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              email: e.target.value,
                            })
                          }
                          className="border px-2 py-1 rounded w-full"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={editedUser.role}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              role: e.target.value,
                            })
                          }
                          className="border px-2 py-1 rounded w-full"
                        >
                          <option>Admin</option>
                          <option>Customer</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">{editedUser.status}</td>
                      <td className="py-3 px-4">
                        {new Date(user.createdAt).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right flex gap-2 justify-end">
                        <button
                          onClick={handleSaveClick}
                          className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setEditingUserId(null)}
                          className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="py-3 px-4">{user.name}</td>
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4">{user.role}</td>
                      <td className="py-3 px-4">{user.status}</td>
                      <td className="py-3 px-4">
                        {new Date(user.createdAt).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 text-right flex gap-2 justify-end">
                        <button
                          onClick={() => handleEditClick(user)}
                          className="text-sm border px-3 py-1 rounded hover:bg-gray-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="text-sm border px-3 py-1 rounded text-red-600 hover:bg-red-50"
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
      )}
    </div>
  );
}

export default ManageUsersPage;
