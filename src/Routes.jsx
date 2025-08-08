// routes.js

import Home from "./pages/Home";
import RootRedirect from "./pages/RootRedirect";
import Logout from "./pages/Logout";
import Dashboard from "./pages/Dashboard";
import HRSelfHelp from "./pages/HRSelfHelp";
import ITSelfHelp from "./pages/ITSelfHelp";
import CompanyNews from "./pages/CompanyNews";
import EmployeeDirectory from "./pages/EmployeeDirectory";
import MarketingSelfHelp from "./pages/MarketingSelfHelp";
import CreatePost from "./pages/CreatePost"; 

const routes = [
  {
    path: "/",
    element: <RootRedirect />,
    authRequired: false
  },
  { path: "/logout-callback", element: <Logout />, authRequired: false },
  { path: "/dashboard", element: <Dashboard />, authRequired: true },
  { path: "/hrselfhelp", element: <HRSelfHelp />, authRequired: true },
  { path: "/itselfhelp", element: <ITSelfHelp />, authRequired: true },
  { path: "/marketing", element: <MarketingSelfHelp />, authRequired: true },
  { path: "/companydirectory", element: <EmployeeDirectory />, authRequired: true },
  { path: "/CompanyNews", element: <CompanyNews />, authRequired: true },
  { path: "/CreatePost", element: <CreatePost />, authRequired: true },
  // ...
];

export default routes;
