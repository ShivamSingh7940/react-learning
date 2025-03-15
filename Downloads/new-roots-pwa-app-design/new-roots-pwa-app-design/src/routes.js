import React from "react";

// Admin Imports
import MainDashboard from "views/admin/dashboard";
import NFTMarketplace from "views/admin/branches";
import Profile from "views/admin/patients";
import DataTables from "views/admin/users";
import SignIn from "views/auth/SignIn";
// Icon Imports
import {
  MdHome,
  MdFormatListBulleted,
  MdPerson,
  MdLock
} from "react-icons/md";

const routes = [
  {
    name: "Dashboard",
    layout: "/admin",
    path: "dashboard",
    icon: <MdHome className="h-6 w-6" />,
    component: <MainDashboard />,
  },
  {
    name: "Branch",
    layout: "/admin",
    path: "branches",
    icon: <MdFormatListBulleted className="h-6 w-6" />,
    component: <NFTMarketplace />,
    secondary: true,
  },
  {
    name: "Users",
    layout: "/admin",
    path: "users",
    icon: <MdPerson className="h-6 w-6" />,
    component: <DataTables />,
  },
  {
    name: "Patients",
    layout: "/admin",
    path: "patients",
    icon: <MdPerson className="h-6 w-6" />,
    component: <Profile />,
  },
   {
     name: "Sign In",
     layout: "/auth",
     path: "sign-in",
     icon: <MdLock className="h-6 w-6" />,
     component: <SignIn />,
   }

];
export default routes;
