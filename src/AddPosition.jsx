import React, { useState } from "react";
import { db } from "./firebase"; // ✅ Make sure this matches your firebase export
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

function AddPosition({ isOpen, onClose }) {
  const [position, setPosition] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!position.trim()) {
      alert("Please enter a position name");
      return;
    }

    try {
      await addDoc(collection(db, "positions"), {
        name: position,
        createdAt: serverTimestamp(),
      });
      setPosition(""); // reset field
      onClose(); // close modal
      alert("✅ Position added successfully!");
    } catch (error) {
      console.error("Error adding position: ", error);
      alert("❌ Failed to add position.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/10 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-lg w-[400px] max-w-[90%] p-6">
        {/* Header */}
        <div className="flex justify-between items-center pb-3">
          <h2 className="text-xl font-bold text-[#353330]">Add Position</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#6B7184]">
              Position
            </label>
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="w-full border border-[#353330] rounded-lg px-3 py-2 mt-1 
                         focus:outline-none focus:ring-[#EDA20A] focus:border-[#EDA20A]"
              placeholder="e.g. Sales"
            />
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

export default AddPosition;
