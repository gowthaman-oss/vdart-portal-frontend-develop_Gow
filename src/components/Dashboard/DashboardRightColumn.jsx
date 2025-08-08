

import TimeZonesCard from "./TimeZoneCard";
import UpcomingEventsCard from "./UpcomingEventsCard";
import QuickAppsCard from "./QuickAppsCard";
import { FiChevronLeft, FiChevronRight, FiGrid, FiCalendar, FiClock } from "react-icons/fi";

function DashboardRightColumn({ 
  collapsed, 
  setCollapsed 
}) {
  return (
    <div
      className={
        collapsed
          ? "w-16 space-y-2 flex flex-col items-center transition-all duration-200 absolute top-40 right-0 bottom-0 h-full z-30 border border-base-300 rounded"
          : "min-w-[280px] space-y-2 transition-all duration-200"
      }
      style={{ position: collapsed ? 'fixed' : 'relative' }}
    >
      <div className={collapsed ? "absolute top-4 left-1" : "absolute top-4 left-1"}>
        <button
          className="hover:cursor-pointer"
          title={collapsed ? "Expand panel" : "Collapse panel"}
          onClick={() => setCollapsed((v) => !v)}
        >
          {collapsed ? (
            <FiChevronLeft size={20} />
          ) : (
            <FiChevronRight size={20} />
          )}
        </button>
      </div>
      {collapsed ? (
        <div 
          className="flex flex-col items-center gap-6 mt-10 hover:cursor-pointer"
          onClick={() => setCollapsed((v) => !v)}
        >
          <span title="Quick Apps">
            <FiGrid size={28} className="w-7 h-7" />
          </span>
          <span title="Upcoming Events">
            <FiCalendar size={28} className="w-7 h-7" />
          </span>
          <span title="Timezones">
            <FiClock size={28} className="w-7 h-7" />
          </span>
        </div>
      ) : (
        <>
          <QuickAppsCard />
          <UpcomingEventsCard />
          <TimeZonesCard />
        </>
      )}
    </div>
  );
}

export default DashboardRightColumn;
