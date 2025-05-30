import React, { useEffect, useState, useCallback } from "react";

function AdviceRequestQueue() {
  const [adviceRequests, setAdviceRequests] = useState([]);
  const [replyBoxOpen, setReplyBoxOpen] = useState(null);
  const [replies, setReplies] = useState({});
  const [employees, setEmployees] = useState(null);
  const [assignments, setAssignments] = useState({});
  const [showSave, setShowSave] = useState({});

  // Page loads by getting Unassigned requests 
  const fetchUnassignedAdviceRequests = useCallback(async () => {
    const unassignedAPI = "http://localhost:3000/admin/advice-requests/unassigned";
    try {
      const res = await fetch(unassignedAPI);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();

      // Format the responses from the API
      const formattedData = data.map(req => ({
        id: req.requestID,
        name: `${req.firstName} ${req.lastName}`,
        email: req.emailAddress,
        phone: req.phone,
        carMake: req.makeName,
        carModel: req.modelName,
        message: req.description,
        submittedAt: req.submittedAt,
        status: req.status,
        employeeID: req.employeeID
      }));
      setAdviceRequests(formattedData); // Update the state with the fetched and formatted data
    } catch (err) {
      console.error("Error fetching unassigned advice requests:", err);
    }
  }, []);

  useEffect(() => {
    fetchUnassignedAdviceRequests();
  }, [fetchUnassignedAdviceRequests]);

  // Pull the employees for the assign drop-down
  useEffect(() => {
    fetch("http://localhost:3000/admin/advice-requests/employees")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setEmployees(data);
      })
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  const handleAssignEmployee = (requestID, employeeID) => {
    fetch(`http://localhost:3000/admin/advice-requests/assign/${requestID}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employeeID }), // Send the employee ID to the backend
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to assign employee");
        }
        return res.json();
      })
      .then(() => {
        fetchUnassignedAdviceRequests();
        alert(`Request ${requestID} assigned successfully!`);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Advice Request Queue
      </h2>

      {/* Filter Buttons - Only "Unassigned" is available and fixed */}
      <div className="mb-4 flex gap-3">
        <button
          className="text-sm px-4 py-2 rounded border bg-gray-200 font-semibold cursor-default"
          disabled // Make it visually clear it's the only option
        >
          Unassigned
        </button>
      </div>

      {/* Conditional rendering based on whether there are unassigned requests */}
      {adviceRequests.length === 0 ? (
        <p className="text-gray-500">No unassigned advice requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Car Make</th>
                <th className="py-3 px-4 font-medium">Car Model</th>
                <th className="py-3 px-4 font-medium">Message</th>
                <th className="py-3 px-4 font-medium">Submitted</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Assigned To</th>
                <th className="py-3 px-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Map through the unassigned advice requests to display them */}
              {adviceRequests.map((req) => (
                <React.Fragment key={req.id}>
                  <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
                    <td className="py-3 px-4">{req.name}</td>
                    <td className="py-3 px-4">{req.email}</td>
                    <td className="py-3 px-4">{req.carMake}</td>
                    <td className="py-3 px-4">{req.carModel}</td>
                    <td className="py-3 px-4">{req.message}</td>
                    <td className="py-3 px-4">
                      {new Date(req.submittedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">{req.status}</td>
                    <td>
                      {/* Employee assignment dropdown */}
                      <select
                        value={assignments[req.id] ?? req.employeeID ?? ""}
                        onChange={(e) => {
                          const selected = e.target.value;
                          // Update local state to reflect the new selection
                          setAssignments((prev) => ({ ...prev, [req.id]: selected }));
                          // Show the Save button for this specific request
                          setShowSave((prev) => ({ ...prev, [req.id]: true }));
                        }}
                        className="border p-1 rounded"
                      >
                        <option value="">Assign employee</option> {/* Default unassigned option */}
                        {employees && // Only render options if employee data has been fetched
                          employees.map((emp) => (
                            <option key={emp.employeeID} value={emp.employeeID}>
                              {emp.firstName + " " + emp.lastName}
                            </option>
                          ))}
                      </select>
                    </td>
                  </tr>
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
