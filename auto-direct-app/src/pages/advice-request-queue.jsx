import React, { useEffect, useState, useCallback } from "react";
import Cookies from "js-cookie";

function AdviceRequestQueue() {
  const [adviceRequests, setAdviceRequests] = useState([]);
  const [replyBoxOpen, setReplyBoxOpen] = useState(null);
  const [replies, setReplies] = useState({});
  const [employees, setEmployees] = useState(null);
  const [assignments, setAssignments] = useState({});
  const [showSave, setShowSave] = useState({});
  const [activeFilter, setActiveFilter] = useState("unassigned");
  const userID = Cookies.get("auto-direct-userID");
  const token = Cookies.get("auto-direct-token");

  // Page loads by getting Unassigned requests 
  const fetchAdviceRequests = useCallback(async (status) => {

    let adviceRequestAPI = "";

    switch (status) {
      case "unassigned":
        adviceRequestAPI = "http://localhost:3000/admin/advice-requests/unassigned";
        break;
      case "in-progress":
        adviceRequestAPI = "http://localhost:3000/admin/advice-requests/in-progress";
        break;
      case "completed":
        adviceRequestAPI = "http://localhost:3000/admin/advice-requests/completed";
        break;
    }

    try {
      const res = await fetch(adviceRequestAPI);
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
      console.error("Error fetching " + status + " advice requests:", err);
    }
  }, []);

  useEffect(() => {
    fetchAdviceRequests(activeFilter);
  }, [fetchAdviceRequests, activeFilter]);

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
    fetch(`http://localhost:3000/admin/advice-requests/assign/`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Authorization": token
       },
      body: JSON.stringify({ requestID, employeeID }), // Send the employee ID to the backend
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to assign employee");
        }
        return res.json();
      })
      .then(() => {
        fetchAdviceRequests(activeFilter);
      })
      .catch((err) => console.error(err));
  };

    // Handler for filter button clicks
  const handleFilterClick = (filterType) => {
    setActiveFilter(filterType);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto pt-20">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        Advice Request Queue
      </h2>

      {/* Filter Buttons - Only "Unassigned" is available and fixed */}
      <div className="mb-4 flex gap-3">
          <button
            onClick={() => handleFilterClick("unassigned")}
            className={`text-sm px-4 py-2 rounded border font-semibold ${
            activeFilter === "unassigned"
              ? "bg-black text-white" // Active state styling
              : "bg-gray-100 text-gray-700 hover:bg-gray-300" // Inactive state styling
          }`}
          >
            Unassigned
          </button>
          <button
            onClick={() => handleFilterClick("in-progress")}
            className={`text-sm px-4 py-2 rounded border font-semibold ${
            activeFilter === "in-progress"
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-300"
          }`}
          >
            In Progress
          </button>
          <button
            onClick={() => handleFilterClick("completed")}
            className={`text-sm px-4 py-2 rounded border font-semibold ${
            activeFilter === "completed"
              ? "bg-black text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-300"
          }`}
          >
            Completed
          </button>
      </div>             

      {/* Conditional rendering based on whether there are unassigned requests */}
      {adviceRequests.length === 0 ? (
        <p className="text-gray-500">No {activeFilter} requests found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-3 px-4 font-medium">Name</th>
                <th className="py-3 px-4 font-medium">Email</th>
                <th className="py-3 px-4 font-medium">Phone</th>
                <th className="py-3 px-4 font-medium">Car</th>
                <th className="py-3 px-4 font-medium">Submitted</th>
                <th className="py-3 px-4 font-medium">Status</th>
                <th className="py-3 px-4 font-medium">Assigned To</th>
                <th className="py-3 px-4 font-medium  justify-center items-center">Save</th>
              </tr>
            </thead>
            <tbody>
              {/* Map through the unassigned advice requests to display them */}
              {adviceRequests.map((req) => (
                <React.Fragment key={req.id}>
                  <tr className="border-b border-gray-200 hover:bg-gray-50 transition">
                    <td className="py-3 px-4">{req.name}</td>
                    <td className="py-3 px-4">{req.email}</td>
                    <td className="py-3 px-4">{req.phone}</td>
                    <td className="py-3 px-4">{req.carMake} {req.carModel}</td>
                    <td className="py-3 px-4 ">
                      {new Date(req.submittedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">{req.status}</td>
                    <td>
                      {/* Employee assignment dropdown */}
                      <select
                        // Use req.employeeID for the initial value from the fetched data
                        // assignments[req.id] takes precedence if the user has changed it
                        value={assignments[req.id] ?? req.employeeID ?? ""}
                        onChange={(e) => {
                          const selected = e.target.value;
                          console.log(`Dropdown for Request ${req.id}: Selected value (employeeID) =`, selected);
                          setAssignments((prev) => ({ ...prev, [req.id]: selected }));
                          setShowSave((prev) => ({ ...prev, [req.id]: selected !== "" }));
                        }}
                        className="border p-1 rounded"
                        disabled={activeFilter !== "unassigned"} // Disable if not on the 'Unassigned' tab
                      >
                        <option value="">
                          {activeFilter === "unassigned" ? "Assign employee" : "N/A"}
                        </option>
                        {employees && employees.length > 0 ? ( // Check if employees array exists and has data
                          employees.map((emp) => (
                            <option key={emp.userID} value={emp.userID}>
                              {emp.firstName + " " + emp.lastName}
                            </option>
                          ))
                        ) : (
                          <option disabled>Loading employees...</option> // Show a loading state
                        )}
                      </select>
                    </td>
                    <td className="py-3 px-4">
                      {/* Save button, conditionally rendered */}
                      {showSave[req.id] && (
                        <button
                          onClick={() => handleAssignEmployee(req.id, assignments[req.id])}
                          className="bg-black hover:bg-gray-700 text-white font-bold py-1 px-3 rounded"
                        >
                          Save
                        </button>
                      )}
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
