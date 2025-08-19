import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function ManageSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    materialLink: '',
  });

  const fetchSubjects = async () => {
    try {
      const res = await axios.get('/api/subjects');
      setSubjects(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error('Error fetching subjects:', error);
      setSubjects([]);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('/api/subjects', formData);
      setFormData({ name: '', description: '', materialLink: '' });
      fetchSubjects();
    } catch (error) {
      console.error('Error adding subject:', error);
    }
  };

  const handleDelete = async id => {
    try {
      await axios.delete(`/api/subjects/${id}`);
      fetchSubjects();
    } catch (error) {
      console.error('Error deleting subject:', error);
    }
  };

  return (
    <motion.div
      className="p-6 md:p-10 max-w-6xl mx-auto text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold mb-6 text-green-400 flex items-center">
        📘 Manage Subjects
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-800 shadow-xl rounded-2xl p-6 mb-10 grid grid-cols-1 md:grid-cols-2 gap-5 border border-gray-600"
      >
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Subject Name"
          className="border border-gray-500 bg-slate-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          required
        />
        <input
          name="materialLink"
          value={formData.materialLink}
          onChange={handleChange}
          placeholder="Study Material Link (URL)"
          className="border border-gray-500 bg-slate-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Subject Description or Syllabus"
          rows={3}
          className="md:col-span-2 border border-gray-500 bg-slate-700 text-white p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          required
        ></textarea>
        <button
          type="submit"
          className="md:col-span-2 bg-gradient-to-r from-green-500 to-green-700 text-white py-3 rounded-lg hover:scale-105 transition"
        >
          ➕ Add Subject
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto shadow-lg rounded-2xl border border-gray-600 bg-slate-800">
        <table className="min-w-full divide-y divide-gray-700 text-sm text-white">
          <thead className="bg-slate-700 text-green-300 uppercase text-sm">
            <tr>
              <th className="px-4 py-3 text-left">Subject Name</th>
              <th className="px-4 py-3 text-left">Description</th>
              <th className="px-4 py-3 text-left">Material Link</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map(sub => (
              <tr key={sub._id} className="hover:bg-slate-700 transition">
                <td className="px-4 py-2 font-semibold">{sub.name}</td>
                <td className="px-4 py-2 text-gray-300">{sub.description}</td>
                <td className="px-4 py-2">
                  <a
                    href={sub.materialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    View Material
                  </a>
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleDelete(sub._id)}
                    className="text-red-400 hover:text-red-600 font-semibold"
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
            {subjects.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-400">
                  No subjects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}