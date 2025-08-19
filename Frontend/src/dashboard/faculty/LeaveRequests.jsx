// src/dashboard/faculty/LeaveRequests.jsx

import React, { useState } from "react";
import { PlaneTakeoff, Search } from "lucide-react";

const initialRequests = [
  { id: 1, name: "Isha Verma", date: "2025-07-26", reason: "Medical", status: "Pending" },
  { id: 2, name: "Rohan Desai", date: "2025-07-27", reason: "Family Function", status: "Approved" },
  { id: 3, name: "Naina Kapoor", date: "2025-07-28", reason: "Travel", status: "Rejected" },
  { id: 4, name: "Yash Thakur", date: "2025-07-29", reason: "Competition", status: "Pending" },
];

const LeaveRequests = () => {
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRequests = initialRequests.filter((req) => {
    const matchesStatus = statusFilter === "All" || req.status === statusFilter;
    const matchesSearch = req.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-600 text-white";
      case "Pending":
        return "bg-yellow-500 text-black";
      case "Rejected":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 text-white p-6">
      <div className="flex items-center gap-2 mb-6">
        <PlaneTakeoff className="text-teal-400" />
        <h2 className="text-2xl font-bold text-indigo-400">Leave Requests</h2>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
        <div className="flex items-center bg-gray-800 rounded-md px-2 w-full sm:w-1/2">
          <Search size={18} className="text-purple-300" />
          <input
            type="text"
            placeholder="Search by name..."
            className="w-full bg-gray-800 p-2 text-white focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="bg-gray-800 text-white p-2 rounded-md border border-gray-700 focus:outline-none"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="bg-[#1f2937] rounded-xl shadow-lg p-4 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-600 text-purple-300">
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4">Date</th>
              <th className="py-2 px-4">Reason</th>
              <th className="py-2 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((req) => (
                <tr key={req.id} className="hover:bg-[#2d3748] transition-all">
                  <td className="py-2 px-4">{req.name}</td>
                  <td className="py-2 px-4 text-blue-300">{req.date}</td>
                  <td className="py-2 px-4 text-gray-300">{req.reason}</td>
                  <td className="py-2 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusBadgeColor(req.status)}`}>
                      {req.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-400">
                  No matching leave requests.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveRequests;



//bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 text-white 