// src/dashboard/students/StudentSchedule.jsx
import React, { useEffect, useState } from "react";
import { getAllSchedules } from "../../services/ScheduleAPI";

const StudentSchedule = () => {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllSchedules();
        setSchedules(data.schedules);
      } catch (error) {
        console.error("Error fetching schedules:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4 text-white">Student Timetable</h2>
      {schedules.map((item, index) => (
        <div key={index} className="mb-6 bg-slate-800 p-4 rounded-lg shadow">
          <h3 className="text-lg text-green-300 font-semibold mb-2">
            {item.department} - {item.year} - {item.day}
          </h3>
          <table className="w-full text-white text-sm border">
            <thead>
              <tr className="bg-slate-700">
                <th className="border px-2 py-1">Time</th>
                <th className="border px-2 py-1">Subject</th>
                <th className="border px-2 py-1">Teacher</th>
              </tr>
            </thead>
            <tbody>
              {item.slots.map((slot, idx) => (
                <tr key={idx}>
                  <td className="border px-2 py-1">{slot.time}</td>
                  <td className="border px-2 py-1">{slot.subject}</td>
                  <td className="border px-2 py-1">{slot.teacher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default StudentSchedule;
