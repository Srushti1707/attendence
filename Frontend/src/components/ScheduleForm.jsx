// import React, { useState } from "react";

// const departments = ["Computer", "Electrical", "Civil", "Mechanical", "IT", "Automobile", "E&TC"];
// const years = ["FY", "SY", "TY"];
// const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
// const timeSlots = [
//   "9:00–10:00",
//   "10:00–11:00",
//   "11:10–11:45", // Lunch
//   "11:45–1:45",
//   "1:45–1:55",   // Short break
//   "1:55–2:55",
//   "2:55–3:55",
// ];

// const ScheduleForm = ({ onSave, onCancel }) => {
//   const [formData, setFormData] = useState({
//     department: "",
//     year: "",
//     day: "",
//     time: "",
//     subject: "",
//     teacher: "",
//   });

//   const handleChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const { subject, teacher } = formData;

//     if (!subject.trim()) {
//       alert("Please enter a subject.");
//       return;
//     }

//     if (!teacher.trim()) {
//       alert("Please enter a teacher.");
//       return;
//     }

//     onSave(formData);
//   };

//   return (
//     <div className="bg-slate-900 text-white p-6 rounded-xl shadow-lg w-full max-w-md">
//       <h2 className="text-2xl font-semibold text-blue-400 mb-6 text-center">📝 Add Schedule</h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label className="block mb-1 text-sm font-medium">Department</label>
//           <select
//             name="department"
//             value={formData.department}
//             onChange={handleChange}
//             required
//             className="w-full p-2 bg-slate-800 border border-gray-600 rounded text-white"
//           >
//             <option value="">-- Select Department --</option>
//             {departments.map((dept) => (
//               <option key={dept} value={dept}>{dept}</option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block mb-1 text-sm font-medium">Year</label>
//           <select
//             name="year"
//             value={formData.year}
//             onChange={handleChange}
//             required
//             className="w-full p-2 bg-slate-800 border border-gray-600 rounded text-white"
//           >
//             <option value="">-- Select Year --</option>
//             {years.map((year) => (
//               <option key={year} value={year}>{year}</option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block mb-1 text-sm font-medium">Day</label>
//           <select
//             name="day"
//             value={formData.day}
//             onChange={handleChange}
//             required
//             className="w-full p-2 bg-slate-800 border border-gray-600 rounded text-white"
//           >
//             <option value="">-- Select Day --</option>
//             {days.map((day) => (
//               <option key={day} value={day}>{day}</option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block mb-1 text-sm font-medium">Time Slot</label>
//           <select
//             name="time"
//             value={formData.time}
//             onChange={handleChange}
//             required
//             className="w-full p-2 bg-slate-800 border border-gray-600 rounded text-white"
//           >
//             <option value="">-- Select Time Slot --</option>
//             {timeSlots.map((slot) => (
//               <option key={slot} value={slot}>{slot}</option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label className="block mb-1 text-sm font-medium">Subject</label>
//           <input
//             type="text"
//             name="subject"
//             value={formData.subject}
//             onChange={handleChange}
//             placeholder="e.g. Java, Workshop"
//             required
//             className="w-full p-2 bg-slate-800 border border-gray-600 rounded text-white"
//           />
//         </div>

//         <div>
//           <label className="block mb-1 text-sm font-medium">Teacher</label>
//           <input
//             type="text"
//             name="teacher"
//             value={formData.teacher}
//             onChange={handleChange}
//             placeholder="Enter teacher name"
//             required
//             className="w-full p-2 bg-slate-800 border border-gray-600 rounded text-white"
//           />
//         </div>

//         <div className="flex justify-between pt-4">
//           <button
//             type="button"
//             onClick={onCancel}
//             className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-white"
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white"
//           >
//             Save
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default ScheduleForm;


// src/components/ScheduleForm.jsx
import React, { useState } from "react";

const ScheduleForm = ({ onSubmit }) => {
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [day, setDay] = useState("");
  const [slots, setSlots] = useState([{ time: "", subject: "", teacher: "" }]);

  const handleSlotChange = (index, field, value) => {
    const updatedSlots = [...slots];
    updatedSlots[index][field] = value;
    setSlots(updatedSlots);
  };

  const addSlot = () => {
    setSlots([...slots, { time: "", subject: "", teacher: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit({ department, year, day, slots });
    }
    setDepartment("");
    setYear("");
    setDay("");
    setSlots([{ time: "", subject: "", teacher: "" }]);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded space-y-3">
      <h2 className="text-xl font-semibold">Add Student Schedule</h2>
      <input value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" className="border p-1 w-full" />
      <input value={year} onChange={(e) => setYear(e.target.value)} placeholder="Year" className="border p-1 w-full" />
      <input value={day} onChange={(e) => setDay(e.target.value)} placeholder="Day" className="border p-1 w-full" />

      {slots.map((slot, index) => (
        <div key={index} className="space-x-2">
          <input value={slot.time} onChange={(e) => handleSlotChange(index, "time", e.target.value)} placeholder="Time" className="border p-1" />
          <input value={slot.subject} onChange={(e) => handleSlotChange(index, "subject", e.target.value)} placeholder="Subject" className="border p-1" />
          <input value={slot.teacher} onChange={(e) => handleSlotChange(index, "teacher", e.target.value)} placeholder="Teacher" className="border p-1" />
        </div>
      ))}
      <button type="button" onClick={addSlot} className="bg-gray-200 p-1">+ Add Slot</button>
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Save Schedule</button>
    </form>
  );
};

export default ScheduleForm;
