import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import ViewProject from "./ViewProject";


function ProjectsTable({ refreshKey, onRefresh, onEdit, searchQuery }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 12;
  const [viewProject, setViewProject] = useState(null);


  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const projList = querySnapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            docId: docSnap.id,
            projectName: data.projectName || "",
            projectId: data.projectId || "",
            clientName: data.clientName || "",
            startDate: data.startDate || null,
            deadline: data.deadline || null,
            status: data.status || "Active",
            assignedEmployees: data.assignedEmployees || [],
          };
        });
        setProjects(projList);
      } catch (err) {
        console.error("Error fetching projects:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [refreshKey]);

  // Delete project
  const handleDelete = async (docId) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteDoc(doc(db, "projects", docId));
      alert("Project deleted successfully!");
      onRefresh?.();
    } catch (err) {
      console.error("Error deleting project:", err);
      alert("Failed to delete project");
    }
  };

  // Filter projects
  const filteredProjects = projects
    .filter(
      (proj) =>
        proj.projectName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.projectId.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => a.projectName.localeCompare(b.projectName));

  // Pagination logic
  const totalPages = Math.ceil(filteredProjects.length / rowsPerPage);
  const indexOfLast = currentPage * rowsPerPage;
  const indexOfFirst = indexOfLast - rowsPerPage;
  const currentRows = filteredProjects.slice(indexOfFirst, indexOfLast);

  if (loading) return <p className="text-center py-10">Loading projects...</p>;

  return (
    <div className="rounded-2xl 2xl:overflow-visible overflow-auto">
      <table className="min-w-full text-left">
        <thead>
          <tr className="text-[#6B7184] font-gilroy font-semibold">
            <th className="py-4 px-6">Project Name</th>
            <th className="py-4 px-6">Project ID</th>
            <th className="py-4 px-6">Start Date</th>
            <th className="py-4 px-6">Deadline</th>
            <th className="py-4 px-6">Status</th>
            <th className="py-4 px-6"></th>
          </tr>
        </thead>
        <tbody>
          {currentRows.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center py-4 text-gray-500">
                No projects found
              </td>
            </tr>
          ) : (
            currentRows.map((proj) => (
              <tr
                key={proj.docId}
                className="border-t border-[#6B7184] hover:bg-[#FFF5E6] transition font-aileron text-[#353330] relative"
              >
                <td className="py-4 px-6">{proj.projectName}</td>
                <td className="py-4 px-6">{proj.projectId}</td>
                <td className="py-4 px-6">
                  {proj.startDate ? proj.startDate.toDate().toLocaleDateString() : "-"}
                </td>
                <td className="py-4 px-6">
                  {proj.deadline ? proj.deadline.toDate().toLocaleDateString() : "-"}
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`font-medium ${
                      proj.status === "Active"
                        ? "text-green-600"
                        : proj.status === "Complete"
                        ? "text-blue-600"
                        : "text-red-500"
                    }`}
                  >
                    {proj.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-gray-500 text-lg relative">
                  <button onClick={() => setOpenMenu(openMenu === proj.docId ? null : proj.docId)}>
                    •••
                  </button>
                  {openMenu === proj.docId && (
                    <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg z-60">
                      <ul className="text-sm">
                        <li
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => { setViewProject(proj); setOpenMenu(null); }}
                        >
                          View Project
                        </li>
                        <li
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => { onEdit(proj); setOpenMenu(null); }}
                        >
                          Edit Project
                        </li>
                        <li
                          className="px-4 py-2 hover:bg-red-50 text-red-500 cursor-pointer"
                          onClick={() => handleDelete(proj.docId)}
                        >
                          Delete Project
                        </li>
                      </ul>
                    </div>
                  )}
                </td>
              </tr>
            ))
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
      <ViewProject
        isOpen={!!viewProject}
        project={viewProject}
        onClose={() => setViewProject(null)}
      />
    </div>
  );
}

export default ProjectsTable;
