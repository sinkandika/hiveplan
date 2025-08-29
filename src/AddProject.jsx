import React, { useState, useEffect } from "react";
import { collection, getDocs, addDoc, Timestamp, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

function AddProject({ isOpen, onClose, onSaved }) {
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [clientName, setClientName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [deadline, setDeadline] = useState("");

  // Fetch employees from Firebase
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "employees"));
        const empList = querySnapshot.docs.map((doc) => doc.data().name);
        setEmployees(empList);
      } catch (err) {
        console.error("Error fetching employees:", err);
      }
    };
    fetchEmployees();
  }, []);

  if (!isOpen) return null;

  const handleSelect = (e) => {
    const value = e.target.value;
    if (value && !selectedEmployees.includes(value)) {
      setSelectedEmployees([...selectedEmployees, value]);
    }
  };

  const removeEmployee = (name) => {
    setSelectedEmployees(selectedEmployees.filter((emp) => emp !== name));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!projectName || !projectId) {
      alert("Project Name and Project ID are required!");
      return;
    }

    try {
      await addDoc(collection(db, "projects"), {
        projectName,
        clientName,
        projectId,
        startDate: startDate ? Timestamp.fromDate(new Date(startDate)) : null,
        deadline: deadline ? Timestamp.fromDate(new Date(deadline)) : null,
        assignedEmployees: selectedEmployees,
        status: "Active",
        createdAt: serverTimestamp(),
      });

      onSaved?.(); // trigger refresh in parent
      onClose();
      
      // Reset form after save
      setProjectName("");
      setClientName("");
      setProjectId("");
      setStartDate("");
      setDeadline("");
      setSelectedEmployees([]);
    } catch (err) {
      console.error("Error adding project:", err);
      alert("Failed to add project");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-[500px] max-w-[90%] p-6">
        {/* Header */}
        <div className="flex justify-between items-center pb-3">
          <h2 className="text-xl font-bold text-[#353330]">Add Project</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black text-xl">
            ✕
          </button>
        </div>

        {/* Form */}
        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Project Name</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              placeholder="Name here"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Client Name</label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              placeholder="Client Name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Project ID</label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              placeholder="ID Here"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          {/* Select Employee */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Assign Employees</label>
            <select
              onChange={handleSelect}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            >
              <option value="">-- Select Employee --</option>
              {employees.map((emp) => (
                <option key={emp} value={emp}>
                  {emp}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2 mt-3">
              {selectedEmployees.map((emp) => (
                <span
                  key={emp}
                  className="bg-[#FFF5E6] border border-[#EDA20A] text-[#353330] px-3 py-1 rounded-full flex items-center gap-2"
                >
                  {emp}
                  <button
                    type="button"
                    onClick={() => removeEmployee(emp)}
                    className="text-red-500 hover:text-red-700"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border text-white bg-[#6B7184]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#EDA20A] text-white font-semibold hover:bg-[#FFC050]"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProject;
