
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";



// Toastify setup
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



// Components
import Navbar from "./components/Navbar";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";



// Admin Dashboard Layout & Pages
import AdminDashboard from "./dashboard/admin/AdminDashboard";
// import Admin from "./dashboard/admin/Admin";
import AdminDashboardMenu from "./dashboard/admin/AdminDashboardMenu";
import AdminProfile from "./dashboard/admin/AdminProfile";
import AssignTeachers from "./dashboard/admin/AssignTeachers";
import AttendancedReport from "./dashboard/admin/AttendancedReport";
import ManageClasses from "./dashboard/admin/ManageClasses";
import ManageStudents from "./dashboard/admin/ManageStudents";
import ManageSubjects from "./dashboard/admin/ManageSubjects";
import ManageTeacher from "./dashboard/admin/ManageTeacher";
import ScheduleClass from "./dashboard/admin/ScheduleClass";
import AdminNotices from "./dashboard/admin/AdminNotices";



// Faculty Dashboard & Pages
import Faculty from "./dashboard/faculty/Faculty";
import FacultyDashboard from "./dashboard/faculty/FacultyDashboard";
import FacultyProfile from "./dashboard/faculty/FacultyProfile";
import MarkAttendance from "./dashboard/faculty/MarkAttendance";
import ViewAttendanceFaculty from "./dashboard/faculty/ViewAttendance";
import ManageClassFaculty from "./dashboard/faculty/ManageClassFaculty";
import StudentsList from "./dashboard/faculty/StudentsList";
import Notices from "./dashboard/faculty/Notices";
import LeaveRequests from "./dashboard/faculty/LeaveRequests";
import AttendanceReport from "./dashboard/faculty/AttendanceReport";
import ClassResources from "./dashboard/faculty/ClassResources";
import FacultyTimeTable from "./dashboard/faculty/FacultyTimeTable"
import ExamMarks from "./dashboard/faculty/ExamMarks";
import Courses from "./dashboard/faculty/Courses";
import Assignments from "./dashboard/faculty/Assignments";


// Student Dashboard & Pages
import StudentDashboard from "./dashboard/students/StudentDashboard";
import StudentDashboardMenu from "./dashboard/students/StudentDashboardMenu";
import StudentProfile from "./dashboard/students/StudentProfile";
import StudentExamMarks from "./dashboard/students/StudentExamMarks";
import StudentTimeTable from "./dashboard/students/StudentTimeTable";
import StudentAttendance from "./dashboard/students/StudentAttendance";
import StudentCourses from "./dashboard/students/StudentCourses";
import StudentAssignments from "./dashboard/students/StudentAssignments";
import SubjectAssignmentData from "./dashboard/students/SubjectAssignmentData";
import StudentNotices from "./dashboard/students/StudentNotices";
import Manageclasses from "./dashboard/students/ManageClasses";
//import ManageClassFaculty from "./dashboard/faculty/ManageClassFaculty";


function App() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/faculty");

  return (
    <>


       {/* ✅ Toast Container for notifications */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

       {/* ✅ Show Navbar only on public/authenticated routes */}
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />



        {/* Admin Routes */}
        {isAuthenticated && (
          <Route path="/admin" element={<AdminDashboard />}>
            <Route path="dashboard" element={<AdminDashboardMenu />} />  {/* ✅ हे जोडा */}
            {/* <Route path="admin" element={<Admin />} /> */}
            <Route path="admindashboardmenu" element={<AdminDashboardMenu />} />
            <Route path="adminprofile" element={<AdminProfile />} />
            <Route path="assignteachers" element={<AssignTeachers />} />
            <Route path="/admin/attendancdreport" element={<AttendancedReport />} />
            <Route path="manageclasses" element={<ManageClasses />} />
            <Route path="managestudents" element={<ManageStudents />} />
            <Route path="managesubjects" element={<ManageSubjects />} />
            <Route path="manageteacher" element={<ManageTeacher />} />
            <Route path="scheduleclass" element={<ScheduleClass />} />
            <Route path="AdminNotices" element={< AdminNotices/>} />
          </Route>
        )}


        {/* Faculty Routes */}
        {isAuthenticated && (
          <Route path="/faculty" element={<Faculty />}>
  <Route path="dashboard" element={<FacultyDashboard />} />
  <Route path="profile" element={<FacultyProfile />} />
  <Route path="mark-attendance" element={<MarkAttendance />} />
  <Route path="view-attendance" element={<ViewAttendanceFaculty />} />
  <Route path="schedule" element={<ManageClassFaculty />} />
  <Route path="students" element={<StudentsList />} />
  <Route path="notices" element={<Notices />} />
  <Route path="leave-requests" element={<LeaveRequests />} />
  <Route path="attendance-report" element={<AttendanceReport />} />
  <Route path="class-resources" element={<ClassResources />} />
  <Route path="timetable" element={<FacultyTimeTable />} />
  <Route path="exam-marks" element={<ExamMarks />} />
  <Route path="courses" element={<Courses />} />
  <Route path="assignments" element={<Assignments />} />
  <Route path="manageclass" element={<ManageClassFaculty />} /> {/* ✅ Add this */}
</Route>

        )}



        {/* Student Routes */}         
        {isAuthenticated && (
          <Route path="/students" element={<StudentDashboard />}>
            <Route index element={<StudentDashboardMenu />} />
            <Route path="studentdashboardmenu" element={<StudentDashboardMenu />} />
            <Route path="studentprofile" element={<StudentProfile />} />
            <Route path="studentexammarks" element={<StudentExamMarks />} />
            <Route path="studenttimetable" element={<StudentTimeTable />} />
            <Route path="studentattendance" element={<StudentAttendance />} />
            <Route path="studentcourses" element={<StudentCourses />} />
            <Route path="studentassignments" element={<StudentAssignments />} />
            <Route path="assignments/:subject" element={<SubjectAssignmentData />} />
            <Route path="studentnotices" element={<StudentNotices />} />
            <Route path="manageclasses" element={<ManageClasses />} />
          </Route>
        )}

      </Routes>
    </>
  );
}

export default App;