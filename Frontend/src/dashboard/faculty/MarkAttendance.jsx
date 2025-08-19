// src/dashboard/faculty/MarkAttendance.jsx

import React, { useState } from "react";
import { CalendarDays, CheckCircle, XCircle } from "lucide-react";

const MarkAttendance = () => {
  const [attendance, setAttendance] = useState({});
  const [date, setDate] = useState("");
  const [subject, setSubject] = useState("");

  const students = [
    { id: 1, name: "Student A" },
    { id: 2, name: "Student B" },
    { id: 3, name: "Student C" },
  ];

  const handleChange = (id, value) => {
    setAttendance((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !subject) {
      alert("Please select a date and subject.");
      return;
    }

    console.log("Attendance submitted:", { date, subject, attendance });
    alert("✅ Attendance submitted successfully!");
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900 text-white">
      <h2 className="text-3xl font-bold text-purple-400 mb-6">Mark Attendance</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-[#1e293b] rounded-2xl shadow-xl p-6 w-full max-w-3xl mx-auto space-y-6"
      >
        {/* Date & Subject Selection */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block mb-1 font-medium">Date</label>
            <div className="flex items-center gap-2 bg-[#334155] px-3 py-2 rounded-lg">
              <CalendarDays size={18} />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-transparent outline-none w-full text-white"
              />
            </div>
          </div>

          <div className="flex-1">
            <label className="block mb-1 font-medium">Subject</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-[#334155] px-3 py-2 rounded-lg text-white"
            >
              <option value="">-- Select Subject --</option>
              <option value="Math">Math</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
            </select>
          </div>
        </div>

        {/* Student List */}
        <div className="space-y-4">
          {students.map((student) => (
            <div
              key={student.id}
              className="bg-[#0f172a] p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between"
            >
              <span className="font-medium text-lg">{student.name}</span>
              <div className="flex gap-6 mt-2 md:mt-0">
                <label className="flex items-center gap-1">
                  <input
                    type="radio"
                    name={`attendance-${student.id}`}
                    value="Present"
                    checked={attendance[student.id] === "Present"}
                    onChange={(e) => handleChange(student.id, e.target.value)}
                  />
                  <CheckCircle size={18} className="text-green-400" />
                  Present
                </label>
                <label className="flex items-center gap-1">
                  <input
                    type="radio"
                    name={`attendance-${student.id}`}
                    value="Absent"
                    checked={attendance[student.id] === "Absent"}
                    onChange={(e) => handleChange(student.id, e.target.value)}
                  />
                  <XCircle size={18} className="text-red-400" />
                  Absent
                </label>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-purple-700 hover:bg-purple-800 transition py-2 rounded-lg text-white font-semibold"
        >
          Submit Attendance
        </button>
      </form>
    </div>
  );
};

export default MarkAttendance;
