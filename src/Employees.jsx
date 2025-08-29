import { useState, useRef, useEffect } from "react";
import SearchIcon from "./assets/search-icon.svg";
import addIcon from "./assets/add-icon-white.svg";

import AccountMenu from "./AccountMenu";
import NotificationMenu from "./NotificationMenu";
import EmployeeTable from "./EmployeeTable";
import AddEmployee from "./AddEmployee"; 
import AddDepartment from "./AddDepartment";
import AddPosition from "./AddPosition";
import EditEmployee from "./EditEmployee";
import ViewEmployee from "./ViewEmployee";

function Employees() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false); 
  const [isDepartmentOpen, setIsDepartmentOpen] = useState(false);
  const [isPositionOpen, setIsPositionOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const dropdownRef = useRef(null);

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
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  
  return (
    <div className="w-full h-full">
      <div className="flex bg-white h-20 items-center">
        <div className="px-2 h-full flex flex-1 items-center">
          {/*Unused Search div*/}
        </div>
        
        <div className="flex flex-1 h-full items-center justify-center space-x-9 md:space-x-20 md:pr-20 md:justify-end ">
          <NotificationMenu />
          <AccountMenu />
        </div>
      </div>

      <div className="2xl:h-full bg-[#F2F2F2]">
        <div className="px-15 py-7">
          <h1 className="text-4xl text-[#353330] font-gilroy font-bold tracking-wider">
            Employees
          </h1>
        </div>
        
        <div className="rounded-2xl px-10 space-y-10 h-full">
          <div
            className="flex bg-white rounded-2xl xl:flex-row flex-col"
            ref={dropdownRef}
          >
            {/* Search */}
            <div className="flex flex-2 py-5 px-10 items-center">
              <div className="flex items-center border rounded-full border-[#6B7184] px-4 py-2 h-10 flex-1 bg-white">
                <img src={SearchIcon} alt="search" className="w-4 h-4 mr-3" />
                <input
                  className="flex-1 focus:outline-none text-sm text-[#353330] placeholder-gray-400 font-aileron"
                  placeholder="Search employee..."
                  type="text"
                  value={searchTerm}              // ✅ controlled input
                  onChange={(e) => setSearchTerm(e.target.value)} // ✅ update state
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-4 flex-col justify-center xl:justify-start md:flex-row items-center 2xl:gap-x-20 md:gap-x-0">
              {/* for filter later*/}
            </div>

            {/* Add New Button */}
            <div className="relative flex flex-1 items-center justify-center px-10 py-5">
              <button
                onClick={() => toggleDropdown("addNew")}
                className="flex items-center bg-[#EDA20A] justify-center h-10 rounded-full px-5 py-2.5 gap-2"
              >
                <img src={addIcon} alt="add" className="w-max h-4" />
                <span className="font-gilroy text-white font-bold tracking-wide text-base">
                  Add New
                </span>
              </button>
              {openDropdown === "addNew" && (
                <div className="absolute right-10 top-16 w-48 bg-white rounded-lg shadow-lg z-10">
                  <ul className="text-sm text-[#353330] font-gilroy">
                    <li
                      onClick={() => {
                        setShowAddModal(true);
                        setOpenDropdown(null);
                      }}
                      className="px-4 py-2 hover:bg-[#FFF5E6] cursor-pointer"
                    >
                      Add Employee
                    </li>
                    <li
                      onClick={() => setIsDepartmentOpen(true)}
                      className="px-4 py-2 hover:bg-[#FFF5E6] cursor-pointer"
                    >
                      Add Department
                    </li>
                    <li 
                      onClick={() => setIsPositionOpen(true)}
                      className="px-4 py-2 hover:bg-[#FFF5E6] cursor-pointer">
                      Add Position
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Employee Table */}
          <div className="p-10 bg-white rounded-2xl">
            <EmployeeTable
              refreshKey={refreshKey}
              searchTerm={searchTerm}  // ✅ pass prop
              onEdit={(emp) => {
                setSelectedEmployee(emp);
                setIsEditOpen(true);
              }}
              onView={(emp) => {
                setSelectedEmployee(emp);
                setIsViewOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* ✅ Modals */}
      <AddEmployee isOpen={showAddModal} onClose={() => setShowAddModal(false)} onSaved={() => setRefreshKey((prev) => prev + 1)} />
      <AddDepartment 
        isOpen={isDepartmentOpen} 
        onClose={() => setIsDepartmentOpen(false)} 
        onSaved={() => setRefreshKey((prev) => prev + 1)} 
      />

      <AddPosition isOpen={isPositionOpen} onClose={() => setIsPositionOpen(false)} />
      <EditEmployee isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} employee={selectedEmployee} onSaved={() => setRefreshKey((prev) => prev + 1)} />
      <ViewEmployee isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} employee={selectedEmployee} />
    </div>
  );
}

export default Employees;
