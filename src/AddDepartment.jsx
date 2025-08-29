// AddDepartment.jsx
import React, { useState,} from "react";
import { db } from "./firebase";
import { collection, addDoc, serverTimestamp} from "firebase/firestore";

function AddDepartment({ isOpen, onClose, onSaved}) {
  const [deptName, setDeptName] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!deptName.trim()) {
      alert("⚠️ Please enter a department name.");
      return;
    }

    try {
      setLoading(true);

      // ✅ log start
      console.log("Adding department:", deptName);

      await addDoc(collection(db, "departments"), {
        name: deptName,
        createdAt: serverTimestamp(),
      });

      console.log("✅ Department added");

      setDeptName("");
      if (onSaved) onSaved();
      onClose();
      alert("✅ Department added successfully!");
    } catch (err) {
      console.error("❌ Error adding department:", err);
      alert("❌ Failed to add department.");
    } finally {
      setLoading(false); // ✅ ALWAYS reset
      console.log("Loading reset");
    }
  };


  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-[400px] max-w-[90%] p-6">
        {/* Header */}
        <div className="flex justify-between items-center pb-3">
          <h2 className="text-xl font-bold text-[#353330]">Add Department</h2>
          <button
            onClick={() => {
              if (!loading) onClose();
            }}
            className="text-gray-500 hover:text-black text-xl"
            disabled={loading}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Department Name
            </label>
            <input
              type="text"
              value={deptName}
              onChange={(e) => setDeptName(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 
                         focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              placeholder="e.g. Marketing"
              disabled={loading}
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                if (!loading) onClose();
              }}
              className="px-4 py-2 rounded-lg border text-white bg-[#6B7184]"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className={`px-4 py-2 rounded-lg text-white font-semibold ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#EDA20A] hover:bg-[#FFC050]"
              }`}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDepartment;
