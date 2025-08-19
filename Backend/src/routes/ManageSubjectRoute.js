// import express from 'express';
// import { createSubject, getAllSubjects, updateSubject, deleteSubject } from '../controller/ManageSubjectController.js';

// const manageSubjectRouter = express.Router();

// // create subjects router
// manageSubjectRouter.post('/create-subject', createSubject);
// // get all subjects router
// manageSubjectRouter.get('/get-getallsubject', getAllSubjects); 
// //update subject router
// manageSubjectRouter.put('/update-subject', updateSubject);
// //delete subject router
// manageSubjectRouter.delete('/delete-subject', deleteSubject);

// export default manageSubjectRouter;
import express from 'express';
import {
  createSubject,
  getAllSubjects,
  updateSubject,
  deleteSubject
} from '../controller/ManageSubjectController.js';

const manageSubjectRouter = express.Router();

// ✅ Create subject
manageSubjectRouter.post('/create-subject', createSubject);

// ✅ Get all subjects
manageSubjectRouter.get('/getall-subjects', getAllSubjects);

// ✅ Update subject by ID (Send ID in params)
manageSubjectRouter.put('/update-subject/:id', updateSubject);

// ✅ Delete subject by ID (Send ID in params)
manageSubjectRouter.delete('/delete-subject/:id', deleteSubject);

export default manageSubjectRouter;
