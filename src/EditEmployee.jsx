// EditEmployee.jsx
import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";

function EditEmployee({ isOpen, onClose, employee, onSaved }) {
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);

  // form fields (pre-filled)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [registered, setRegistered] = useState("");
  const [status, setStatus] = useState("Active");

  useEffect(() => {
    if (employee) {
      setName(employee.name || "");
      setEmail(employee.email || "");
      setPhone(employee.phone || "");
      setEmployeeId(employee.employeeId || "");
      setDepartment(employee.department || "");
      setPosition(employee.position || "");
      setRegistered(employee.registered || "");
      setStatus(employee.status || "Active");
    }
  }, [employee]);

  useEffect(() => {
    const fetchDepartments = async () => {
      const querySnapshot = await getDocs(collection(db, "departments"));
      setDepartments(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };
    const fetchPositions = async () => {
      const querySnapshot = await getDocs(collection(db, "positions"));
      setPositions(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    };

    if (isOpen) {
      fetchDepartments();
      fetchPositions();
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!employee?.id) return;

    try {
      await updateDoc(doc(db, "employees", employee.id), {
        name,
        email,
        phone,
        employeeId,
        department,
        position,
        registered,
        status,
      });

      alert("Employee updated successfully!");
      if (onSaved) onSaved();  // ✅ trigger refresh
      onClose();
    } catch (err) {
      console.error("Error updating employee:", err);
      alert("Failed to update employee");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-[500px] max-w-[90%] p-6">
        {/* Header */}
        <div className="flex justify-between items-center pb-3">
          <h2 className="text-xl font-bold text-[#353330]">Edit Employee</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Phone Number
            </label>
            <input
              type="number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          {/* Employee ID */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              ID
            </label>
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              required
            >
              <option value="">-- Select Department --</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          {/* Position */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Position
            </label>
            <select
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              required
            >
              <option value="">-- Select Position --</option>
              {positions.map((pos) => (
                <option key={pos.id} value={pos.name}>
                  {pos.name}
                </option>
              ))}
            </select>
          </div>

          {/* Registered Date */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Registered
            </label>
            <input
              type="date"
              value={registered}
              onChange={(e) => setRegistered(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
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
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditEmployee;
