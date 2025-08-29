import React from "react";

function ViewProject({ isOpen, onClose, project }) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
      <div className="bg-white p-5 rounded-2xl shadow-lg w-[450px] max-w-[90%] max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6">
          <h2 className="text-xl font-bold text-[#353330]">Project Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div className="p-6 overflow-y-auto">
          <div className="space-y-3 text-base font-aileron">
            <div className="flex justify-between">
              <span className="text-[#6B7184] font-medium">Project Name</span>
              <span className="text-[#353330]">{project.projectName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7184] font-medium">Project ID</span>
              <span className="text-[#353330]">{project.projectId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7184] font-medium">Client</span>
              <span className="text-[#353330]">{project.clientName || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7184] font-medium">Start Date</span>
              <span className="text-[#353330]">
                {project.startDate ? project.startDate.toDate().toLocaleDateString() : "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7184] font-medium">Deadline</span>
              <span className="text-[#353330]">
                {project.deadline ? project.deadline.toDate().toLocaleDateString() : "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7184] font-medium">Status</span>
              <span
                className={`font-medium ${
                  project.status === "Active"
                    ? "text-green-600"
                    : project.status === "Complete"
                    ? "text-blue-600"
                    : "text-red-500"
                }`}
              >
                {project.status}
              </span>
            </div>
            <div>
              <span className="text-[#6B7184] font-medium">Assigned Employees</span>
              <ul className="mt-1 list-disc max-h-40 overflow-y-auto">
                {project.assignedEmployees?.length
                  ? project.assignedEmployees.map((emp, i) => (
                      <li key={i} className="text-[#353330]">{emp}</li>
                    ))
                  : <li className="text-[#353330]">-</li>}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewProject;
