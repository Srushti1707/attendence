import React, { useState } from "react";

const ManageStudents = () => {
  const studentData = {
    "Computer Science": [
      { id: 1, name: "Ravi Shinde", email: "ravi@cs.com", mobileno: "9876543210", semester: "Sem 5" },
      { id: 2, name: "Sneha Patil", email: "sneha@cs.com", mobileno: "9123456789", semester: "Sem 3" },
      { id: 3, name: "Amit Kale", email: "amit@cs.com", mobileno: "9988776655", semester: "Sem 6" },
      { id: 4, name: "Pooja Joshi", email: "pooja@cs.com", mobileno: "9876512345", semester: "Sem 1" },
      { id: 5, name: "Rahul More", email: "rahul@cs.com", mobileno: "9512345678", semester: "Sem 4" },
    ],
    Mechanical: [
      { id: 1, name: "Ajay Pawar", email: "ajay@mech.com", mobileno: "9012345678", semester: "Sem 3" },
      { id: 2, name: "Meera Desai", email: "meera@mech.com", mobileno: "9112233445", semester: "Sem 5" },
      { id: 3, name: "Nilesh Wagh", email: "nilesh@mech.com", mobileno: "9090909090", semester: "Sem 2" },
      { id: 4, name: "Komal Rane", email: "komal@mech.com", mobileno: "8888888888", semester: "Sem 1" },
      { id: 5, name: "Tejas Jadhav", email: "tejas@mech.com", mobileno: "9876541230", semester: "Sem 4" },
    ],
    Civil: [
      { id: 1, name: "Sagar Patil", email: "sagar@civil.com", mobileno: "7788996655", semester: "Sem 6" },
      { id: 2, name: "Nikita K.", email: "nikita@civil.com", mobileno: "7894561230", semester: "Sem 2" },
      { id: 3, name: "Yash D.", email: "yash@civil.com", mobileno: "9638527410", semester: "Sem 3" },
      { id: 4, name: "Rutuja R.", email: "rutuja@civil.com", mobileno: "9988771122", semester: "Sem 5" },
      { id: 5, name: "Omkar Z.", email: "omkar@civil.com", mobileno: "7897897890", semester: "Sem 1" },
    ],
    Electrical: [
      { id: 1, name: "Deepak T.", email: "deepak@elec.com", mobileno: "9111222333", semester: "Sem 3" },
      { id: 2, name: "Anjali M.", email: "anjali@elec.com", mobileno: "9000088888", semester: "Sem 4" },
      { id: 3, name: "Mohit G.", email: "mohit@elec.com", mobileno: "9080706050", semester: "Sem 6" },
      { id: 4, name: "Snehal R.", email: "snehal@elec.com", mobileno: "9874563210", semester: "Sem 2" },
      { id: 5, name: "Vinay P.", email: "vinay@elec.com", mobileno: "9988221100", semester: "Sem 1" },
    ],
    Electronics: [
      { id: 1, name: "Ramesh S.", email: "ramesh@ele.com", mobileno: "9022334455", semester: "Sem 5" },
      { id: 2, name: "Jyoti K.", email: "jyoti@ele.com", mobileno: "9110001112", semester: "Sem 4" },
      { id: 3, name: "Nikhil N.", email: "nikhil@ele.com", mobileno: "9001122334", semester: "Sem 6" },
      { id: 4, name: "Priya S.", email: "priya@ele.com", mobileno: "9876543211", semester: "Sem 2" },
      { id: 5, name: "Satish D.", email: "satish@ele.com", mobileno: "7778889990", semester: "Sem 3" },
    ],
    IT: [
      { id: 1, name: "Aarti Z.", email: "aarti@it.com", mobileno: "9823456789", semester: "Sem 3" },
      { id: 2, name: "Manoj J.", email: "manoj@it.com", mobileno: "9933445566", semester: "Sem 2" },
      { id: 3, name: "Sanket R.", email: "sanket@it.com", mobileno: "9871234560", semester: "Sem 1" },
      { id: 4, name: "Kiran B.", email: "kiran@it.com", mobileno: "9988776655", semester: "Sem 5" },
      { id: 5, name: "Shraddha P.", email: "shraddha@it.com", mobileno: "9990001112", semester: "Sem 6" },
    ],
    AI: [
      { id: 1, name: "Pratik R.", email: "pratik@ai.com", mobileno: "9000000001", semester: "Sem 3" },
      { id: 2, name: "Disha M.", email: "disha@ai.com", mobileno: "9000000002", semester: "Sem 2" },
      { id: 3, name: "Niraj S.", email: "niraj@ai.com", mobileno: "9000000003", semester: "Sem 5" },
      { id: 4, name: "Tanvi W.", email: "tanvi@ai.com", mobileno: "9000000004", semester: "Sem 4" },
      { id: 5, name: "Swapnil V.", email: "swapnil@ai.com", mobileno: "9000000005", semester: "Sem 6" },
    ],
  };

  const [selectedDept, setSelectedDept] = useState("Computer Science");

  const handleDeptClick = (dept) => {
    setSelectedDept(dept);
  };

  const students = studentData[selectedDept];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <h1 className="text-3xl font-bold mb-6">Manage Students</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        {Object.keys(studentData).map((dept) => (
          <button
            key={dept}
            onClick={() => handleDeptClick(dept)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedDept === dept
                ? "bg-green-500 text-white"
                : "bg-gray-700 hover:bg-gray-600"
            }`}
          >
            {dept}
          </button>
        ))}
      </div>

      <div className="bg-white text-black rounded-xl overflow-hidden shadow-lg">
        <table className="min-w-full">
          <thead className="bg-gray-200 text-sm uppercase">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Mobile</th>
              <th className="p-3 text-left">Semester</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-b hover:bg-gray-100">
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.email}</td>
                <td className="p-3">{student.mobileno}</td>
                <td className="p-3">{student.semester}</td>
                <td className="p-3">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageStudents;
