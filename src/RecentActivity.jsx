import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";

function RecentActivity() {
  const [projects, setProjects] = useState([]);
  const [today] = useState(new Date());

  // Fetch the 5 most recent projects
  useEffect(() => {
    const fetchRecentProjects = async () => {
      try {
        const projectsRef = collection(db, "projects");
        const q = query(projectsRef, orderBy("createdAt", "desc"), limit(4));
        const snapshot = await getDocs(q);
        const projList = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            projectName: data.projectName || "",
            status: data.status || "Active",
            deadline: data.deadline?.toDate() || null,
          };
        });
        setProjects(projList);
      } catch (err) {
        console.error("Error fetching recent projects:", err);
      }
    };

    fetchRecentProjects();
  }, []);

  // Format full date (e.g., 26 August, 2025)
  const formattedDate = today.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Generate week days (Sunday - Saturday)
  const weekDays = [];
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);
    weekDays.push(date);
  }

  return (
    <div className="px-8 py-7">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-gilroy text-2xl font-bold tracking-wider text-[#353330]">
          Recent Activity
        </h1>
        <span className="text-sm text-[#6B7184] font-aileron">
          {formattedDate}
        </span>
      </div>

      {/* Calendar Strip */}
      <div className="grid xl:grid-cols-7 mt-5 h-20 text-center">
        {weekDays.map((day, idx) => {
          const isToday =
            day.getDate() === today.getDate() &&
            day.getMonth() === today.getMonth() &&
            day.getFullYear() === today.getFullYear();

          return (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center py-2 rounded-lg font-gilroy font-bold 
                ${isToday ? "bg-[#EDA20A] text-white tracking-wider" : "text-[#6B7184] tracking-wider"}
                ${isToday ? "block" : "hidden xl:flex"} 
              `}
            >
              <span className="text-sm">
                {day.toLocaleDateString("en-US", { weekday: "short" })}
              </span>
              <span className="text-lg">{day.getDate()}</span>
            </div>
          );
        })}
      </div>

      {/* Recent Projects List */}
      <div className="mt-6 space-y-4 font-aileron">
        {projects.length === 0 && (
          <p className="text-[#6B7184]">No recent projects found.</p>
        )}

        {projects.map((proj) => (
          <div
            key={proj.id}
            className="flex items-center justify-between border-b border-[#6B7184] pb-4"
          >
            <div className="space-y-1">
              <h2 className="text-lg text-[#353330]">{proj.projectName}</h2>
              <p className="text-xs text-[#6B7184]">
                Deadline:{" "}
                {proj.deadline
                  ? proj.deadline.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "-"}
              </p>
            </div>
            <span
              className={`font-aileron font-bold ${
                proj.status === "Active"
                  ? "text-green-600"
                  : proj.status === "Complete"
                  ? "text-blue-600"
                  : "text-red-500"
              }`}
            >
              {proj.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;
