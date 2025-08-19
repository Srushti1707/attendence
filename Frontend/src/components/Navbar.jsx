// client/src/components/Navbar.jsx

import React from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();

  const goToDashboard = () => {
    const role = localStorage.getItem("role");

    if (role === "admin") {
      navigate("/admin/dashboard");
    } else if (role === "faculty") {
      navigate("/faculty/dashboard");
    } else if (role === "student") {
      navigate("/students");
    } else {
      alert("Unknown role.");
    }
  };


  const handleLogout = () => {
    localStorage.clear(); // logout करण्यासाठी
    navigate("/login");   // login page वर redirect
  };

  return (
    <nav className="w-full bg-[#1e1e2f] text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h2 className="text-xl font-bold">Student Attendance</h2>
      <div className="space-x-6">
        <button onClick={() => navigate("/home")}>Home</button>
        <button onClick={() => navigate("/about")}>About Us</button>
        {/* <Link to="/students"> */}
        <button
          onClick={goToDashboard}
          className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
        >
          Go to Dashboard
        </button>
        {/* </Link> */}

        
         <button
          onClick={() => handleLogout(navigate)}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 ml-4"
        >
          Logout
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
