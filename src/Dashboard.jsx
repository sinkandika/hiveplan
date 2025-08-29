import SearchIcon from "./assets/search-icon.svg";
import AccountIcon from "./assets/account-icon.svg";
import Notification from "./assets/notification-icon.svg";

import Overview from "./Overview";
import RecentActivity from "./RecentActivity";
import QuickAction from "./QuickAction";
import Performance from "./Performance";
import EmployeesProjects from "./EmployeesProjects";
import PerformanceWaveChart from "./PerformanceWaveChart";
import AccountMenu from "./AccountMenu";
import NotificationMenu from "./NotificationMenu";


function Dashboard() {

  return (
    <div className="w-full h-full">
      <div className="flex bg-white h-20 items-center">
        <div className="px-2 h-full flex flex-1 items-center">
          <div className="flex items-center border rounded-full border-[#6B7184] px-4 py-2 max-w-md h-10 flex-1 bg-white md:ml-5">
            <img src={SearchIcon} alt="search" className="w-4 h-4 mr-3" />
            <input
              className="flex-1 focus:outline-none text-sm text-[#353330] placeholder-gray-400 font-aileron"
              placeholder="Search anything..."
              type="text"
            />
          </div>
        </div>
        <div className="flex flex-1 h-full items-center justify-center space-x-9 md:space-x-20 md:pr-20 md:justify-end ">
          <NotificationMenu />
          <AccountMenu />
        </div>
      </div>
      <div className="2xl:h-full bg-[#F2F2F2]">
        <div className="px-15 py-7">
          <h1 className="text-4xl text-[#353330] font-gilroy font-bold tracking-wider">
            Dashboard
          </h1>
        </div>
        <div className="px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-10">
              <div className="bg-white rounded-2xl px-8 py-5 ">
                <Overview />
              </div>
              <div className="bg-white rounded-2xl px-8 py-5">
                <RecentActivity />
              </div>
            </div>
            <div className="lg:col-span-1 space-y-10">
              <div className="bg-white rounded-2xl px-8 py-5">
                <QuickAction />
              </div>
              <div className="grid grid-cols-1 space-y-10 xl:grid-cols-1 xl:space-x-0 lg:space-y-10 2xl:grid-cols-2 2xl:space-y-0 2xl:space-x-10 ">
                <div className="bg-white rounded-2xl px-8 py-5">
                  <Performance />
                </div>
                <div className="bg-white rounded-2xl px-8 py-5">
                  <EmployeesProjects />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
