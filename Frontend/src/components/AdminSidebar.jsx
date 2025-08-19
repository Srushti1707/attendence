
import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUserShield, FaTachometerAlt, FaUser, FaChalkboardTeacher,
  FaClipboardList, FaUsers, FaBook, FaUserTie, FaCalendarAlt, FaEye
} from "react-icons/fa";
// import { Link } from "react-router-dom";

const SidebarItem = ({ to, label, icon: Icon }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
        isActive ? "bg-purple-600 text-white" : "text-slate-300 hover:bg-slate-700"
      }`
    }
  >
    <Icon className="text-lg" />
    <span>{label}</span>
  </NavLink>
);

const AdminSidebar = () => {
  return (
    <aside className="w-70 h-screen bg-slate-900 text-white p-5 shadow-lg">
      <h2 className="text-xl font-bold mb-6 text-purple-400 flex items-center gap-2">
        <FaUserShield />
        Admin Panel
      </h2>
      <nav className="flex flex-col gap-2">
        {/* <SidebarItem to="/admin/admin" label="Admin" icon={FaUserShield} /> */}
        <SidebarItem to="/admin/admindashboardmenu" label="Admin Dashboard" icon={FaTachometerAlt} />
        <SidebarItem to="/admin/adminprofile" label="Admin Profile" icon={FaUser} />
        <SidebarItem to="/admin/assignteachers" label="Assign Teachers" icon={FaChalkboardTeacher} />
        <SidebarItem to="/admin/attendancdreport" label="Attendance Report" icon={FaClipboardList} />
        <SidebarItem to="/admin/manageclasses" label="Manage Classes" icon={FaCalendarAlt} />
        <SidebarItem to="/admin/managestudents" label="Manage Students" icon={FaUsers} />
        <SidebarItem to="/admin/managesubjects" label="Manage Subjects" icon={FaBook} />
        <SidebarItem to="/admin/manageteacher" label="Manage Teachers" icon={FaUserTie} />
        <SidebarItem to="/admin/scheduleclass" label="Schedule Class" icon={FaCalendarAlt} />
        <SidebarItem to="/admin/AdminNotices" label="Admin Notices" icon={FaEye} />


        

         <button
          onClick={() => handleLogout(navigate)}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 ml-4"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
