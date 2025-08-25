import React from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import GroupsIcon from "@mui/icons-material/Groups";
import StarIcon from "@mui/icons-material/Star";
import JoinInnerIcon from "@mui/icons-material/JoinInner";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import MessageIcon from "@mui/icons-material/Message";
import HelpIcon from "@mui/icons-material/Help";
import SettingsIcon from "@mui/icons-material/Settings";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";

const Sidebar = () => {
  return (
    <aside className=" bg-white flex flex-col ml-6 mb-3  w-80   h-screen   p-3  ">
      <div className="flex items-center justify-center py-6">

        <img  src="/images/gra.png"
  alt="logo"
  className="w-20  h-25 mr-5"
/>

        <span className="font-bold text-2xl">
          
    <span className="text-red-600">E</span>
          <span className="text-black">Learn</span>
        </span>
      </div>

      <nav className="flex-1 px-4 flex flex-col justify-between h-screen">

    <ul className="space-y-2">

          <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">

     <DashboardIcon className="mr-3 text-blue-500 text-xl" /> 
     Dashboard
          </li>
      <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">

            <CalendarMonthIcon className="mr-3 text-blue-500 text-xl" /> Calendar
      </li>

   <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">
            <AccountBalanceIcon className="mr-3 text-blue-500 text-xl" />
             Library
          </li>

   <li className="flex items-center p-2 rounded-lg bg-gradient-to-r from-gray-100 to-blue-300 text-blue-700 font-semibold cursor-pointer shadow-md">
            <GroupsIcon className="mr-3 text-xl" /> 
            Classroom
          </li>

      <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">

            <StarIcon className="mr-3 text-blue-500 text-xl" />
             Courses
      </li>

    <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">

            <JoinInnerIcon className="mr-3 text-blue-500 text-xl" />

             Integration
          </li>
     <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">

  <AssignmentIndIcon className="mr-3 text-blue-500 text-xl" />
             Assignments
          </li>

     <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">
            <PersonAddAlt1Icon className="mr-3 text-blue-500 text-xl" />
             Attendance
          </li>

          <li className="flex items-center p-2 rounded-lg hover:bg-gray-200 cursor-pointer">
            <MessageIcon className="mr-3 text-blue-500 text-xl" /> 
            Messages
          </li>
        </ul>

        <ul className="space-y-2 mb-4">

         
   <li className="flex items-center p-2 hover:bg-gray-100 rounded-lg 
   text-gray-500 
      cursor-pointer">

       <HelpIcon className="mr-3 text-gray-500 text-xl" />
             Help
          </li>

          <li className="flex items-center p-2 hover:bg-gray-100 rounded-lg text-gray-500
           cursor-pointer">
    <SettingsIcon className="mr-3 text-gray-500 text-xl" /> 
            Settings
          </li>

          <li className="flex items-center p-2 hover:bg-gray-100 rounded-lg text-gray-500 
          cursor-pointer">
   <ExitToAppIcon className="mr-3 text-gray-500 text-xl" /> 
            Log out
          </li>

        </ul>
      </nav>
      
    </aside>
  );
};

export default Sidebar;
