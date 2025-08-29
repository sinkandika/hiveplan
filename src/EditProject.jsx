import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs, doc, updateDoc, Timestamp } from "firebase/firestore";

function EditProject({ isOpen, onClose, project, onSaved }) {
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [clientName, setClientName] = useState("");
  const [projectId, setProjectId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Active"); // <-- new state for status

  // Load all employees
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

  // Populate form when project changes
  useEffect(() => {
    if (project) {
      setProjectName(project.projectName || "");
      setClientName(project.clientName || "");
      setProjectId(project.projectId || "");
      setStartDate(project.startDate ? project.startDate.toDate().toISOString().substr(0, 10) : "");
      setDeadline(project.deadline ? project.deadline.toDate().toISOString().substr(0, 10) : "");
      setSelectedEmployees(project.assignedEmployees || []);
      setStatus(project.status || "Active"); // <-- set current status
    }
  }, [project]);

  if (!isOpen || !project) return null;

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
    try {
      const docRef = doc(db, "projects", project.docId);
      await updateDoc(docRef, {
        projectName,
        clientName,
        projectId,
        startDate: startDate ? Timestamp.fromDate(new Date(startDate)) : null,
        deadline: deadline ? Timestamp.fromDate(new Date(deadline)) : null,
        assignedEmployees: selectedEmployees,
        status, // <-- update status
      });

      onSaved?.(); // refresh table in parent
      onClose();
    } catch (err) {
      console.error("Error updating project:", err);
      alert("Failed to update project");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-[500px] max-w-[90%] p-6">
        <div className="flex justify-between items-center pb-3">
          <h2 className="text-xl font-bold text-[#353330]">Edit Project</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black text-xl">✕</button>
        </div>

        <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
          {/* Existing fields */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Project Name</label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Client Name</label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Project ID</label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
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

          {/* Status dropdown */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            >
              <option value="Active">Active</option>
              <option value="Complete">Complete</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>

          {/* Employees */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">Assign Employees</label>
            <select
              onChange={handleSelect}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            >
              <option value="">-- Select Employee --</option>
              {employees.map((emp) => (
                <option key={emp} value={emp}>{emp}</option>
              ))}
            </select>

            <div className="flex flex-wrap gap-2 mt-3">
              {selectedEmployees.map((emp) => (
                <span
                  key={emp}
                  className="bg-[#FFF5E6] border border-[#EDA20A] text-[#353330] px-3 py-1 rounded-full flex items-center gap-2"
                >
                  {emp}
                  <button type="button" onClick={() => removeEmployee(emp)} className="text-red-500 hover:text-red-700">✕</button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border text-white bg-[#6B7184]">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#EDA20A] text-white font-semibold hover:bg-[#FFC050]">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProject;
