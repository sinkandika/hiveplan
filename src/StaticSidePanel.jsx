import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { useState, useEffect } from "react";
import HivePlanLogo from "./assets/hiveplan-logo.png"
import DashboardIcon from "./assets/dashboard.svg";
import DashboardActiveIcon from "./assets/dashboard-active.svg";
import EmployeesIcon from "./assets/employees.svg";
import EmployeesActiveIcon from "./assets/employees-active.svg";
import ProjectsIcon from "./assets/projects.svg";
import ProjectsActiveIcon from "./assets/projects-active.svg";
import SettingsIcon from "./assets/settings.svg";
import SettingsActiveIcon from "./assets/settings-active.svg";
import LogoutIcon from "./assets/logout.svg";
import Hiveplan from "./assets/hiveplan.png";

function StaticSidePanel() {
  const navigate = useNavigate();
  const auth = getAuth();
  const [showConfirm, setShowConfirm] = useState(false);

  // store user info
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
      }
    });

    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-24 md:w-80 bg-white shadow-lg flex flex-col">
        {/* Logo */}
        <div className="justify-center flex">
          <img
            src={HivePlanLogo}
            alt="Logo"
            className="w-max h-9 mt-10 mb-25 mr-2 hidden md:block"
          />
          <img
            src={Hiveplan}
            alt="Icon"
            className="w-max h-9 mt-10 mb-25 mr-2 block md:hidden"
          />
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 p-4 space-y-6 text-gray-700 font-aileron tracking-wider text-lg">
          {/* Dashboard link */}
          <NavLink
            to="/sidepanel"
            end
            className={({ isActive }) =>
              isActive
                ? "block bg-[#FFF5E6] text-[#EDA20A] font-bold rounded px-3 py-2"
                : "block hover:bg-gray-100 rounded px-3 py-2"
            }
          >
            {({ isActive }) => (
              <span className="flex items-center my-1">
                <img
                  src={isActive ? DashboardActiveIcon : DashboardIcon}
                  alt="Dashboard"
                  className="w-max h-6 mr-12 ml-3"
                />
                Dashboard
              </span>
            )}
          </NavLink>

          {/* Employees link */}
          <NavLink
            to="/sidepanel/employees"
            end
            className={({ isActive }) =>
              isActive
                ? "block bg-[#FFF5E6] text-[#EDA20A] font-bold rounded px-3 py-2"
                : "block hover:bg-gray-100 rounded px-3 py-2"
            }
          >
            {({ isActive }) => (
              <span className="flex items-center my-1">
                <img
                  src={isActive ? EmployeesActiveIcon : EmployeesIcon}
                  alt="Employees"
                  className="w-max h-6 mr-12 ml-3"
                />
                Employees
              </span>
            )}
          </NavLink>

          {/* Projects link */}
          <NavLink
            to="/sidepanel/projects"
            end
            className={({ isActive }) =>
              isActive
                ? "block bg-[#FFF5E6] text-[#EDA20A] font-bold rounded px-3 py-2"
                : "block hover:bg-gray-100 rounded px-3 py-2"
            }
          >
            {({ isActive }) => (
              <span className="flex items-center my-1">
                <img
                  src={isActive ? ProjectsActiveIcon : ProjectsIcon}
                  alt="Projects"
                  className="w-max h-6 mr-12 ml-3"
                />
                Projects
              </span>
            )}
          </NavLink>

          {/* Settings link */}
          <NavLink
            to="/sidepanel/settings"
            end
            className={({ isActive }) =>
              isActive
                ? "block bg-[#FFF5E6] text-[#EDA20A] font-bold rounded px-3 py-2"
                : "block hover:bg-gray-100 rounded px-3 py-2"
            }
          >
            {({ isActive }) => (
              <span className="flex items-center my-1">
                <img
                  src={isActive ? SettingsActiveIcon : SettingsIcon}
                  alt="Settings"
                  className="w-max h-6 mr-12 ml-3"
                />
                Settings
              </span>
            )}
          </NavLink>

          {/* Logout */}
          <div>
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full flex items-center justify-start hover:bg-gray-100 rounded px-3 py-2"
            >
              <span className="flex items-center my-1">
                <img
                  src={LogoutIcon}
                  alt="Logout"
                  className="w-max h-6 mr-12 ml-3"
                />
                Logout
              </span>
            </button>
          </div>
        </nav>

        {/* User info at bottom */}
        <div className="p-4 mb-5 text-base ml-10 hidden md:block">
          <div className="font-semibold">{user?.displayName || "User"}</div>
          <div className="text-gray-500">{user?.email || "user@email.com"}</div>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>

      {/* Confirm Logout Modal */}
      {showConfirm && (
        <div className="fixed inset-0 flex items-center justify-center bg-transparent z-40">
          <div className="bg-white rounded-lg p-6 shadow-lg w-80">
            <h2 className="text-lg font-semibold mb-4">Confirm Logout</h2>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to log out?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StaticSidePanel;
