import React, { useEffect, useState } from 'react';
import { fetchNotices } from '../../services/noticeService';

const StudentNotices = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const getNotices = async () => {
      const data = await fetchNotices();
      setNotices(data);
    };
    getNotices();
  }, []);

  return (
    <div className="p-6 text-white">
      <h2 className="text-2xl font-bold mb-4">Student Notices</h2>

      <ul className="space-y-2">
        {notices
          .filter((n) => n.role === "Student" || n.role === "All")
          .map((notice, idx) => (
            <li key={idx} className="bg-gray-800 p-3 rounded">{notice.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentNotices;
