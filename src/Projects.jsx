import SearchIcon from "./assets/search-icon.svg";
import addIcon from "./assets/add-icon-white.svg";
import { useState, useRef, useEffect } from "react";
import AccountMenu from "./AccountMenu";
import NotificationMenu from "./NotificationMenu";
import ProjectsTable from "./ProjectsTable";
import AddProject from "./AddProject";
import EditProject from "./EditProject";

function Projects() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false); 
  const [refreshKey, setRefreshKey] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");


  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="w-full h-full">
      {/* Top Bar */}
      <div className="flex bg-white h-20 items-center">
        <div className="px-2 h-full flex flex-1 items-center">
          {/*Unused Search div*/}
        </div>
        
        <div className="flex flex-1 h-full items-center justify-center space-x-9 md:space-x-20 md:pr-20 md:justify-end ">
          <NotificationMenu />
          <AccountMenu />
        </div>
      </div>

      {/* Main Section */}
      <div className="bg-[#F2F2F2] min-h-screen px-10">
        <div className="px-5 py-7">
          <h1 className="text-4xl text-[#353330] font-gilroy font-bold tracking-wider">
            Projects
          </h1>
        </div>
        {/* Search + Add */}
        <div
          className="flex bg-white rounded-2xl p-5 mb-8"
          ref={dropdownRef}
        >
          <div className="flex flex-2 px-5 items-center">
            <div className="flex flex-1 items-center border rounded-full px-4 py-2 mr-5">
              <img src={SearchIcon} alt="search" className="w-4 h-4 mr-3"/>
              <input
                className="flex-1 focus:outline-none text-sm text-[#353330] placeholder-gray-400 font-aileron"
                placeholder="Search project..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-4 flex-col justify-center xl:justify-start md:flex-row items-center 2xl:gap-x-20 md:gap-x-0">
            {/* for filter later*/}
          </div>

          <div className="relative">
            <button
              onClick={() => toggleDropdown("addNew")}
              className="flex items-center bg-[#EDA20A] text-white rounded-full px-5 py-2 gap-2"
            >
              <img src={addIcon} alt="add" className="h-4"/>
              Add New
            </button>

            {openDropdown === "addNew" && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-10">
                <ul className="text-sm text-[#353330]">
                  <li
                    onClick={() => {
                      setShowAddModal(true);
                      setOpenDropdown(null);
                    }}
                    className="px-4 py-2 hover:bg-[#FFF5E6] cursor-pointer"
                  >
                    Add Project
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white rounded-2xl p-10">
          <ProjectsTable
            refreshKey={refreshKey}
            searchQuery={searchQuery} // ✅ new
            onRefresh={() => setRefreshKey(prev => prev + 1)}
            onEdit={(proj) => {
              setSelectedProject(proj);
              setIsEditOpen(true);
            }}
          />
        </div>
      </div>

      {/* Add Project Modal */}
      <AddProject
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSaved={() => setRefreshKey(prev => prev + 1)}
      />

      {/* Edit Project Modal */}
      <EditProject
        isOpen={isEditOpen}
        project={selectedProject}
        onClose={() => setIsEditOpen(false)}
        onSaved={() => setRefreshKey(prev => prev + 1)}
      />
    </div>
  );
}

export default Projects;
