// import express from 'express';
// import {
//   createAssignFaculty,
//   getAssignFaculty,
//   updateAssignFaculty,
//   deleteAssignFaculty
// } from '../controller/FacultyAssignController.js';

// const assignfacultyRouter = express.Router();
// //createAssignFaculty router
// assignfacultyRouter.post('/create-assignfaculty',createAssignFaculty);
// // getAssignFaculty router
// assignfacultyRouter.get('/get-assignfaculty', getAssignFaculty);
// // updateAssignFaculty router
// assignfacultyRouter.put('/update-assignfaculty', updateAssignFaculty);
// //deleteAssignFaculty router
// assignfacultyRouter.delete('/delete-assignfaculty',deleteAssignFaculty);

// export default assignfacultyRouter;
import express from 'express';
import {
  createAssignFaculty,
  getAssignFaculty,
  updateAssignFaculty,
  deleteAssignFaculty
} from '../controller/FacultyAssignController.js';

const assignfacultyRouter = express.Router();

// Create Assignment
assignfacultyRouter.post('/create-assignfaculty', createAssignFaculty);

// Get All Assignments
assignfacultyRouter.get('/get-assignfaculty', getAssignFaculty);

// ✅ Update Assignment by ID (id in path)
assignfacultyRouter.put('/update-assignfaculty/:id', updateAssignFaculty);

// ✅ Delete Assignment by ID (id in path)
assignfacultyRouter.delete('/delete-assignfaculty/:id', deleteAssignFaculty);

export default assignfacultyRouter;
