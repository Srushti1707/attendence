import React, { useState } from 'react';

const StudentForm = ({ onSubmit, onCancel, initialData = {} }) => {
  const [student, setStudent] = useState({
    user:'',
    name: '',
    rollno: '',
    course: '',
    semester: '',
    department: '',
    batch: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    ...initialData
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...student, semester: Number(student.semester) });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-gray-900 p-6 rounded-lg shadow-lg max-w-2xl mx-auto mt-6 grid grid-cols-1 gap-4"
    >
      {/* Name Field */}
      <input
        type="text"
        name="name"
        value={student.name}
        onChange={handleChange}
        placeholder="Enter Student Name"
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="rollno"
        placeholder="Roll No"
        value={student.rollno}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="semester"
        type="number"
        placeholder="Semester"
        value={student.semester}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="department"
        placeholder="Departments"
        value={student.department}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="batch"
        placeholder="Batch"
        value={student.batch}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="phone"
        placeholder="Phone"
        value={student.phone}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <input
        name="dob"
        type="date"
        value={student.dob}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <select
        name="gender"
        value={student.gender}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      <textarea
        name="address"
        placeholder="Address"
        value={student.address}
        onChange={handleChange}
        required
        className="border border-gray-300 rounded-md p-2 text-sm h-24 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500"
      />

      <div className="flex justify-end gap-4">
        <button
          type="submit"
          className="bg-violet-600 hover:bg-violet-700 text-white font-medium px-4 py-2 rounded-md shadow"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium px-4 py-2 rounded-md shadow"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
