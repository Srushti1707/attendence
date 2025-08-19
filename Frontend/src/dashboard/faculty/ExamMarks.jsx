import React, { useState } from "react";
import { FileDown, Pencil, Save } from "lucide-react";
import jsPDF from "jspdf";
import "jspdf-autotable";

const initialMarks = [
  { id: 1, name: "Alice", subject: "Math", marks: 92 },
  { id: 2, name: "Bob", subject: "Science", marks: 85 },
  { id: 3, name: "Charlie", subject: "English", marks: 78 },
  { id: 4, name: "Daisy", subject: "Math", marks: 88 },
];

const ExamMarks = () => {
  const [marksData, setMarksData] = useState(initialMarks);
  const [editId, setEditId] = useState(null);
  const [subjectFilter, setSubjectFilter] = useState("All");

  const handleChange = (id, newMarks) => {
    setMarksData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, marks: parseInt(newMarks) } : item
      )
    );
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Exam Marks Report", 14, 16);
    const filteredData = marksData
      .filter((item) => subjectFilter === "All" || item.subject === subjectFilter)
      .map((item) => [item.name, item.subject, item.marks]);

    doc.autoTable({
      head: [["Student Name", "Subject", "Marks"]],
      body: filteredData,
      startY: 20,
    });
    doc.save("exam_marks_report.pdf");
  };

  const subjects = ["All", ...new Set(initialMarks.map((item) => item.subject))];

  return (
    <div className="min-h-screen p-6 text-white bg-gradient-to-br from-purple-900 via-[#1e1b4b] to-gray-900">
      <h2 className="text-3xl font-bold text-indigo-300 mb-6">Exam Marks</h2>

      {/* Filter & Download Section */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <select
          className="bg-gray-800 text-white p-2 rounded"
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          {subjects.map((sub, i) => (
            <option key={i} value={sub}>
              {sub}
            </option>
          ))}
        </select>

        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white"
        >
          <FileDown size={18} /> Download PDF
        </button>
      </div>

      {/* Marks Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#1f2937] text-left rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-gray-800 text-gray-300">
              <th className="py-2 px-4">Student Name</th>
              <th className="py-2 px-4">Subject</th>
              <th className="py-2 px-4">Marks</th>
              <th className="py-2 px-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {marksData
              .filter((item) => subjectFilter === "All" || item.subject === subjectFilter)
              .map((student) => (
                <tr key={student.id} className="border-b border-gray-700">
                  <td className="py-2 px-4">{student.name}</td>
                  <td className="py-2 px-4">{student.subject}</td>
                  <td className="py-2 px-4">
                    {editId === student.id ? (
                      <input
                        type="number"
                        className="p-1 rounded bg-gray-800 text-white w-20"
                        value={student.marks}
                        onChange={(e) => handleChange(student.id, e.target.value)}
                      />
                    ) : (
                      student.marks
                    )}
                  </td>
                  <td className="py-2 px-4">
                    {editId === student.id ? (
                      <button
                        onClick={() => setEditId(null)}
                        className="text-green-400 hover:text-green-300"
                      >
                        <Save size={18} />
                      </button>
                    ) : (
                      <button
                        onClick={() => setEditId(student.id)}
                        className="text-yellow-400 hover:text-yellow-300"
                      >
                        <Pencil size={18} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExamMarks;
