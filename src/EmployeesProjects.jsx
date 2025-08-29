import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

const EmployeesProjects = () => {
  const [topEmployees, setTopEmployees] = useState([]);

  useEffect(() => {
    const fetchEmployeesProjects = async () => {
      try {
        const snapshot = await getDocs(collection(db, "projects"));
        const employeeCount = {};

        snapshot.docs.forEach((doc) => {
          const { assignedEmployees } = doc.data();
          if (assignedEmployees && Array.isArray(assignedEmployees)) {
            assignedEmployees.forEach((name) => {
              const trimmedName = name.trim();
              if (trimmedName) {
                employeeCount[trimmedName] = (employeeCount[trimmedName] || 0) + 1;
              }
            });
          }
        });

        // Convert object to array and sort descending by number of projects
        const sortedEmployees = Object.entries(employeeCount)
          .map(([name, tasks]) => ({ name, tasks }))
          .sort((a, b) => b.tasks - a.tasks)
          .slice(0, 7); // Top 5

        setTopEmployees(sortedEmployees);
      } catch (err) {
        console.error("Error fetching employee projects:", err);
      }
    };

    fetchEmployeesProjects();
  }, []);

  return (
    <div className="px-8 py-4">
      <h1 className="font-gilroy text-2xl font-bold tracking-wider text-[#353330]">
        Employees Projects
      </h1>

      <table className="w-full text-left mt-5">
        <thead>
          <tr className="text-[#6B7184] text-base border-b font-gilroy">
            <th className="py-2 px-3">Name</th>
            <th className="py-2 px-3 text-center">Projects</th>
          </tr>
        </thead>
        <tbody>
          {topEmployees.length === 0 && (
            <tr>
              <td colSpan={2} className="py-4 px-3 text-[#6B7184] font-aileron">
                No data available
              </td>
            </tr>
          )}
          {topEmployees.map((emp, index) => (
            <tr
              key={index}
              className="border-b last:border-0 font-aileron tracking-wide text-[#353330]"
            >
              <td className="py-4 px-3">{emp.name}</td>
              <td className="py-4 px-3 text-center font-medium">{emp.tasks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeesProjects;
