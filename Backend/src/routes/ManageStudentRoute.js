import express from 'express';
import {
  createStudentController,
  getAllStudentsController,
  updateStudentController,
  deleteStudentController
} from '../controller/ManageStudentController.js';

const manageStudentRouter = express.Router();
//create-managestudent router
manageStudentRouter.post('/create-managestudent', createStudentController);
///getall-managestudent router
manageStudentRouter.get('/getall-managestudent', getAllStudentsController);
//update-managestudent router
manageStudentRouter.put('/update-managestudent', updateStudentController);
//delete-managestudent router
manageStudentRouter.delete('/delete-managestudent', deleteStudentController);

export default manageStudentRouter;
