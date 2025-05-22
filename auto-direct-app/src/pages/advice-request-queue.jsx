import React, { useEffect, useState } from "react";

function AdviceRequestQueue() {
  const [pendingList, setPendingList] = useState([]); //pending list
  const [resolvedList, setResolvedList] = useState([]); // resolved list
  const [rejectedList, setRejectedList] = useState([]); //rejected list
  const [filterStatus, setFilterStatus] = useState("All");
  const [replyBoxOpen, setReplyBoxOpen] = useState(null);
  const [replies, setReplies] = useState({});
  const [employees, setEmployees] = useState(null)
  const [assignments, setAssignments] = useState({});
  const [showSave, setShowSave] = useState({});

  // Load from localStorage or use dummy data
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("adviceRequests")) || [
      {
        id: 1,
        name: "Jane Smith",
        email: "jane@example.com",
        carModel: "Honda Civic",
        message: "Can I trade in my current vehicle?",
        submittedAt: "2025-05-13T12:34:00Z",
        status: "Pending",
      },
      {
        id: 2,
        name: "Mark Johnson",
        email: "mark@example.com",
        carModel: "Mazda CX-5",
        message: "Do you offer after-sales support?",
        submittedAt: "2025-05-12T10:10:00Z",
        status: "Resolved",
      },
      {
        id: 3,
        name: "Ava Walker",
        email: "ava@example.com",
        carModel: "Toyota RAV4",
        message: "Can I get a weekend delivery?",
        submittedAt: "2025-05-10T09:45:00Z",
        status: "Rejected",
      },
    ];
    setPendingList(data.filter((r) => r.status === "Pending"));
    setResolvedList(data.filter((r) => r.status === "Resolved"));
    setRejectedList(data.filter((r) => r.status === "Rejected"));
  }, []);

    useEffect(() => {
      fetch("http://localhost:3000/vehicle/manage-vehicles")
        .then((res) => res.json())
        .then((data) => setCars(data))
        .catch((err) => console.error("Error fetching cars:", err));
    }, []);


  // Below retrieves the Employees for assigning advice requests

  useEffect(() => {
    fetch("http://localhost:3000/admin-routes/advice-requests/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  // Need to plug this in when an Employee selects an Employee in 'Assign To'

  const handleAssignEmployee = (request, employee) => {
    fetch(`http://localhost:3000/admin-routes/advice-requests/assign/${request}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employee }),
    })
    .then((res) => {
      if (!res.ok) throw new Error("Unable to assign employee");
      return res.json();
    })
    .catch((err) => console.error(err));

  };

  // Save all to localStorage
  const updateLocalStorage = (pending, resolved, rejected) => {
    const combined = [...pending, ...resolved, ...rejected];
    localStorage.setItem("adviceRequests", JSON.stringify(combined));
  };

  const handleResolve = (request) => {
    const updatedPending = pendingList.filter((r) => r.id !== request.id);
    const updatedResolved = [
      ...resolvedList,
      { ...request, status: "Resolved" },
    ];
    setPendingList(updatedPending);
    setResolvedList(updatedResolved);
    updateLocalStorage(updatedPending, updatedResolved, rejectedList);
    alert(`Marked as resolved: ${request.name}`);
  };

  const handleReject = (request) => {
    const updatedPending = pendingList.filter((r) => r.id !== request.id);
    const updatedRejected = [
      ...rejectedList,
      { ...request, status: "Rejected" },
    ];
    setPendingList(updatedPending);
    setRejectedList(updatedRejected);
    updateLocalStorage(updatedPending, resolvedList, updatedRejected);
    alert(`Rejected: ${request.name}`);
  };

  const handleReply = (id) => {
    setReplyBoxOpen(replyBoxOpen === id ? null : id);
  };

  const handleSendReply = (request) => {
    const message = replies[request.id];
    if (!message?.trim()) {
      alert("Please enter a reply message.");
      return;
    }

    alert(`Reply sent to ${request.name}:\n\n"${message}"`);
    handleResolve(request);
    setReplies((prev) => ({ ...prev, [request.id]: "" }));
    setReplyBoxOpen(null);
  };

  // Combine all requests and filter them
  const allRequests = [
    ...pendingList.map((r) => ({ ...r, status: "Pending" })),
    ...resolvedList.map((r) => ({ ...r, status: "Resolved" })),
    ...rejectedList.map((r) => ({ ...r, status: "Rejected" })),
  ];

  const filteredRequests =
    filterStatus === "All"
      ? allRequests
      : allRequests.filter((r) => r.status === filterStatus);

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Advice Request Queue
      </h2>

      {/* Filter Buttons */}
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

      {/* No results */}
      {filteredRequests.length === 0 ? (
        <p className="text-gray-500">No advice requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Car Model</th>
                <th className="py-3 px-4 font-medium">Message</th>
                <th className="py-3 px-4 font-medium">Submitted</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Assigned To</th>
                <th className="py-3 px-4 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req) => (
                <React.Fragment key={req.id}>
                  <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
                    <td className="py-3 px-4">{req.name}</td>
                    <td className="py-3 px-4">{req.email}</td>
                    <td className="py-3 px-4">{req.carModel}</td>
                    <td className="py-3 px-4">{req.message}</td>
                    <td className="py-3 px-4">
                      {new Date(req.submittedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">{req.status}</td>
                    <td> {/* This td will be the drop-down for Staff Assignment */}
                    <select
                      value={assignments[req.id] ?? req.employee ?? ""}
                      onChange={(e) => {
                        const selected = e.target.value;
                        setAssignments((prev) => ({ ...prev, [req.id]: selected }));
                        setShowSave((prev) => ({ ...prev, [req.id]: true }));
                      }}
                      className="border p-1 rounded"
                    >
                      <option value="">Assign employee</option>
                      {employees &&
                        employees.map((emp) => (
                          <option key={emp.employeeID} value={emp.employeeID}>
                            {emp.firstName + ' ' + emp.lastName}
                          </option>
                    ))}
                    </select>
                    </td>                    
                    <td className="py-3 px-4 text-right flex gap-2 justify-end">
                    {showSave[req.id] && (
                      <button
                        onClick={() => {
                          handleAssignEmployee(req.id, assignments[req.id]);
                          setShowSave((prev) => ({ ...prev, [req.id]: false }));
                        }}
                        className="ml-2 text-sm bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                      >
                        Save
                      </button>
                    )}
                    </td>
                  </tr>

                  {/* Reply Box */}
                  {replyBoxOpen === req.id && (
                    <tr className="bg-gray-50">
                      <td colSpan={7} className="p-4">
                        <label className="block mb-2 font-medium">
                          Reply to {req.name}:
                        </label>
                        <textarea
                          rows="3"
                          value={replies[req.id] || ""}
                          onChange={(e) =>
                            setReplies((prev) => ({
                              ...prev,
                              [req.id]: e.target.value,
                            }))
                          }
                          className="w-full border rounded p-2 text-sm mb-2"
                          placeholder="Type your reply message here..."
                        />
                        <button
                          onClick={() => handleSendReply(req)}
                          className="text-sm bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                        >
                          Send Reply
                        </button>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdviceRequestQueue;
