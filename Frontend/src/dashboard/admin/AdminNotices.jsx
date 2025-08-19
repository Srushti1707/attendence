import React, { useEffect, useState } from 'react';
import { fetchNotices, createNotice } from '../../services/noticeService';

const AdminNotices = () => {
  const [notices, setNotices] = useState([]);
  const [newNotice, setNewNotice] = useState("");

  useEffect(() => {
    const getNotices = async () => {
      const data = await fetchNotices();
      setNotices(data);
    };
    getNotices();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNotice.trim()) return;
    const noticeData = {
      title: newNotice,
      role: "Admin", // or 'All' if you want everyone to see
      createdAt: new Date()
    };
    const created = await createNotice(noticeData);
    setNotices([created, ...notices]);
    setNewNotice("");
  };

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Admin Notices</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <input
          value={newNotice}
          onChange={(e) => setNewNotice(e.target.value)}
          className="px-4 py-2 text-black rounded-md w-96 mr-2"
          placeholder="Enter notice..."
        />
        <button className="bg-cyan-600 px-4 py-2 rounded-md hover:bg-cyan-700">Post</button>
      </form>

      <ul className="space-y-2">
        {notices
          .filter((n) => n.role === "Admin" || n.role === "All")
          .map((notice, idx) => (
            <li key={idx} className="bg-gray-800 p-3 rounded">{notice.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminNotices;
