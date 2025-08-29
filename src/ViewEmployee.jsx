import React from "react";

function ViewEmployee({ isOpen, onClose, employee }) {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-[400px] max-w-[90%] p-6">
        {/* Header */}
        <div className="flex justify-between items-center pb-3">
          <h2 className="text-xl font-bold text-[#353330]">Employee Details</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Info list */}
        <div className="mt-4 space-y-3 text-base font-aileron">
          <div className="flex justify-between">
            <span className="text-[#6B7184] font-medium">Name</span>
            <span className="text-[#353330]">{employee.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7184] font-medium">Email</span>
            <span className="text-[#353330]">{employee.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7184] font-medium">Phone</span>
            <span className="text-[#353330]">{employee.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7184] font-medium">Department</span>
            <span className="text-[#353330]">{employee.department}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7184] font-medium">Position</span>
            <span className="text-[#353330]">{employee.position}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B7184] font-medium">Status</span>
            <span
              className={`${
                employee.status === "Inactive"
                  ? "text-red-500"
                  : "text-[#353330]"
              }`}
            >
              {employee.status || "Active"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewEmployee;
