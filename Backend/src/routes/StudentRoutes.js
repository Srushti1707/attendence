import express from 'express';
import {
  createStudentController,
  getAllStudentsController,
  updateStudentController,
  deleteStudentController
} from '../controller/StudentController.js';

const router = express.Router();

router.post('/create', createStudentController);
router.get('/', getAllStudentsController);
router.put('/:id', updateStudentController);
router.delete('/:id', deleteStudentController);

export default router;
