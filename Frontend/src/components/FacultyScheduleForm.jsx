import React, { useState } from "react";

const FacultyScheduleForm = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    facultyName: "",
    subject: "",
    day: "",
    date: "",
    time: "",
    semester: "",
    year: "",
    department: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-[400px] shadow-lg">
        <h2 className="text-xl font-bold mb-4">Add Faculty Schedule</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          {Object.keys(formData).map((key) => (
            <input
              key={key}
              type={key === "date" ? "date" : "text"}
              name={key}
              placeholder={key.replace(/([A-Z])/g, " $1")}
              value={formData[key]}
              onChange={handleChange}
              className="border p-2 w-full rounded"
              required
            />
          ))}
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FacultyScheduleForm;
