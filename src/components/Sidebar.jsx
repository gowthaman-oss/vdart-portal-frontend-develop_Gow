import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { FiHome, FiUsers, FiBookOpen, FiSettings, FiChevronLeft, FiChevronRight, FiBriefcase, FiMonitor, FiGlobe } from "react-icons/fi";

function Sidebar({ isLoggedIn }) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  if (!isLoggedIn && isLoggedIn !== null) {
    return null;
  }
  const linkBase = "flex items-center px-4 py-2 rounded-lg font-medium ";
  const activeClass = "bg-blue-100 text-blue-700";
  const getLinkClass = (path) =>
    location.pathname === path ? linkBase + activeClass : linkBase;
  return (
    <aside
      className={
        `${collapsed
          ? 'w-14 sm:w-16 md:w-18 flex flex-col items-center min-h-screen border-r border-base-300 transition-all duration-200'
          : 'w-40 sm:w-48 md:w-54 flex flex-col min-h-screen border-r border-base-300 transition-all duration-200'} `
      }
      style={{ transition: 'width 0.2s' }}
    >
      <button
        className="mt-1 mx-2 rounded hover:bg-gray-200 self-end hover:cursor-pointer"
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        onClick={() => setCollapsed((v) => !v)}
      >
        {collapsed ? (
          <FiChevronRight size={20} />
        ) : (
          <FiChevronLeft size={20} />
        )}
      </button>
      <nav className="flex-1 px-2 py-1 space-y-1">
        <Link to="/dashboard" className={getLinkClass("/dashboard")}> 
          <span className="mr-3"><FiHome className="w-5 h-5" /></span>
          {!collapsed && "Dashboard"}
        </Link>
        <div className="pt-4">
          {!collapsed && <h3 className="px-4 text-xs font-semibold uppercase tracking-wider">Self-Help</h3>}
          <Link to="/hrselfhelp" className={getLinkClass("/hrselfhelp")}> 
            <span className="mr-3"><FiBookOpen className="w-5 h-5" /></span>
            {!collapsed && "HR"}
          </Link>
          <Link to="/itselfhelp" className={getLinkClass("/itselfhelp")}> 
            <span className="mr-3"><FiMonitor className="w-5 h-5" /></span>
            {!collapsed && "IT"}
          </Link>
          <Link to="/marketing" className={getLinkClass("/marketing")}> 
            <span className="mr-3"><FiGlobe className="w-5 h-5" /></span>
            {!collapsed && "Marketing"}
          </Link>
        </div>
        <div className="pt-4">
          {!collapsed && <h3 className="px-4 text-xs font-semibold uppercase tracking-wider">Company</h3>}
          <Link to="/companydirectory" className={getLinkClass("/companydirectory")}> 
            <span className="mr-3"><FiUsers className="w-5 h-5" /></span>
            {!collapsed && "Directory"}
          </Link>
          <Link to="/companynews" className={getLinkClass("/companynews")}> 
            <span className="mr-3"><FiBriefcase className="w-5 h-5" /></span>
            {!collapsed && "News"}
          </Link>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;