import { useState, useEffect, useRef } from "react";
import { db } from "./firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";

function EmployeeTable({ onEdit, onView, refreshKey, searchTerm }) {
  const [employees, setEmployees] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 12;
  const menuRef = useRef(null);

  // Fetch employees
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "employees"));
        const empList = querySnapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));
        setEmployees(empList);
      } catch (err) {
        console.error("Error fetching employees:", err);
      }
    };
    fetchEmployees();
  }, [refreshKey]);

  // Delete employee
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await deleteDoc(doc(db, "employees", id));
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
      setOpenMenu(null);
      alert("Employee deleted successfully!");
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert("Failed to delete employee");
    }
  };

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter and sort employees
  const filteredEmployees = employees
    .filter((emp) => emp.name.toLowerCase().includes(searchTerm?.toLowerCase() || ""))
    .sort((a, b) => a.name.localeCompare(b.name));

  // Pagination logic
  const totalPages = Math.ceil(filteredEmployees.length / rowsPerPage);
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentRows = filteredEmployees.slice(indexOfFirst, indexOfLast);

  return (
    <div className="rounded-2xl 2xl:overflow-visible overflow-auto">
      <table className="min-w-full text-left relative">
        <thead>
          <tr className="text-[#6B7184] text-base font-gilroy font-semibold">
            <th className="py-4 px-6">Name</th>
            <th className="py-4 px-6">ID</th>
            <th className="py-4 px-6">Department</th>
            <th className="py-4 px-6">Position</th>
            <th className="py-4 px-6">Registered</th>
            <th className="py-4 px-6">Status</th>
            <th className="py-4 px-6"></th>
          </tr>
        </thead>
        <tbody>
          {currentRows.length > 0 ? (
            currentRows.map((emp) => (
              <tr
                key={emp.id}
                className="border-t border-[#6B7184] hover:bg-[#FFF5E6] transition font-aileron text-[#353330] relative"
              >
                <td className="py-4 px-6">{emp.name}</td>
                <td className="py-4 px-6">{emp.employeeId || "-"}</td>
                <td className="py-4 px-6">{emp.department}</td>
                <td className="py-4 px-6">{emp.position}</td>
                <td className="py-4 px-6">
                  {emp.registered || emp.createdAt?.toDate?.().toLocaleDateString()}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`font-medium ${
                      emp.status === "Inactive" ? "text-red-500" : "text-[#353330]"
                    }`}
                  >
                    {emp.status || "Active"}
                  </span>
                </td>
                <td className="py-4 px-6 text-gray-500 cursor-pointer text-lg relative">
                  <span onClick={() => setOpenMenu(openMenu === emp.id ? null : emp.id)}>
                    •••
                  </span>

                  {openMenu === emp.id && (
                    <div
                      ref={menuRef}
                      className="absolute right-6 top-12 w-44 bg-white rounded-lg shadow-lg z-50"
                    >
                      <ul className="text-sm text-[#353330] font-gilroy">
                        <li
                          onClick={() => {
                            onView(emp);
                            setOpenMenu(null);
                          }}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        >
                          View Employee
                        </li>
                        <li
                          onClick={() => {
                            onEdit(emp);
                            setOpenMenu(null);
                          }}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        >
                          Edit Employee
                        </li>
                        <li
                          onClick={() => handleDelete(emp.id)}
                          className="px-4 py-2 hover:bg-red-50 text-red-500 cursor-pointer"
                        >
                          Delete Employee
                        </li>
                      </ul>
                    </div>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="py-6 text-center text-gray-500">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1 ? "bg-[#EDA20A] text-white" : "bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeTable;
