// src/dashboard/faculty/FacultySchedule.jsx
import React, { useEffect, useState } from "react";
import { getAllSchedules } from "../services/ScheduleAPI";

const FacultySchedule = () => {
  const [schedules, setSchedules] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllSchedules();
        setSchedules(data);
      } catch (error) {
        console.error("Error fetching schedules:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="text-white p-4">
      <h2 className="text-xl font-bold mb-4">Faculty Schedule</h2>
      {schedules.length === 0 ? (
        <p>No schedules available.</p>
      ) : (
        schedules.map((schedule, index) => (
          <div key={index} className="border border-gray-500 p-4 rounded mb-4">
            <h3 className="font-semibold">
              {schedule.department} - {schedule.year} - {schedule.day}
            </h3>
            <ul className="mt-2">
              {schedule.slots.map((slot, idx) => (
                <li key={idx}>
                  <strong>{slot.time}:</strong> {slot.subject} ({slot.teacher})
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default FacultySchedule;
