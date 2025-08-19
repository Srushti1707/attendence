// src/dashboard/faculty/StudentsList.jsx
import React, { useState } from "react";
import { Users, Search } from "lucide-react";

const initialStudents = [
  { id: 1, name: "Aarav Mehta", roll: "CS101", status: "Present" },
  { id: 2, name: "Isha Verma", roll: "CS102", status: "Absent" },
  { id: 3, name: "Rohan Desai", roll: "CS103", status: "Present" },
  { id: 4, name: "Naina Kapoor", roll: "CS104", status: "Present" },
  { id: 5, name: "Yash Thakur", roll: "CS105", status: "Absent" },
];

const StudentsList = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = initialStudents.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.roll.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 p-6 text-white">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Users className="text-purple-300" />
          <h2 className="text-3xl font-bold text-purple-200">Students List</h2>
        </div>

        <div className="mb-6 flex items-center bg-[#2a2f4a] rounded-md overflow-hidden shadow-lg">
          <span className="px-3 text-purple-400">
            <Search size={20} />
          </span>
          <input
            type="text"
            placeholder="Search by name or roll number..."
            className="w-full p-2 bg-transparent text-white focus:outline-none placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="bg-[#1e293b] rounded-xl shadow-xl overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-purple-300 border-b border-gray-700">
                <th className="py-3 px-4">Roll No</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-[#323b54] transition-all duration-200"
                  >
                    <td className="py-3 px-4 text-blue-200 font-semibold">
                      {student.roll}
                    </td>
                    <td className="py-3 px-4">{student.name}</td>
                    <td
                      className={`py-3 px-4 font-bold ${
                        student.status === "Present"
                          ? "text-green-400"
                          : "text-red-400"
                      }`}
                    >
                      {student.status}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center py-6 text-gray-400">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentsList;
