

import DashboardRightColumn from "../components/Dashboard/DashboardRightColumn";
import { useState } from "react";
import NewsAnnouncementsCard from "../components/Dashboard/NewsAnnouncementsCard";
import ShoutoutsCard from "../components/Dashboard/ShoutOutsCard";
import UserGreetingCard from "../components/Dashboard/UserGreetingCard";
import ImageCarousel from "../components/Dashboard/ImageCarousel";




function Dashboard() {

  // Collapsed state for right column
  const [rightCollapsed, setRightCollapsed] = useState(false);

  return (
    <div className="flex">
      <div className="flex-1 overflow-y-auto p-8">
        <div className="fade-in space-y-2">
          <UserGreetingCard />
          <div
            className={
              rightCollapsed
              ? "grid grid-cols-1 gap-8 mr-12"
              : "grid grid-cols-1 lg:grid-cols-3 gap-8"
            }
          >
            <div
              className={
                rightCollapsed ? "space-y-8" : "lg:col-span-2 space-y-8"
              }
            >
              <ImageCarousel />
              <NewsAnnouncementsCard />
              <ShoutoutsCard />
            </div>
            <DashboardRightColumn
              collapsed={rightCollapsed}
              setCollapsed={setRightCollapsed}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
