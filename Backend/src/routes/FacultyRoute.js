// import express from 'express';
// import { createFaculty } from '../controller/FacultyController.js';

// src/routes/facultyRoutes.js
import express from "express";
import {
  createFaculty,
  getAllFaculty,
  getFacultyById,
  updateFaculty,
  deleteFaculty
} from "../controller/FacultyController.js";

const facultyRouter=express.Router();

// facultyRouter.post('/create-faculty',createFaculty);
// हे default route path नको: `/create`, `/all`, etc
// याऐवजी हे वापर:

facultyRouter.post("/", createFaculty);       // POST /api/v1/faculty
facultyRouter.get("/", getAllFaculty);        // GET  /api/v1/faculty
facultyRouter.get("/:id", getFacultyById);
facultyRouter.put("/:id", updateFaculty);     // PUT  /api/v1/faculty/:id
facultyRouter.delete("/:id", deleteFaculty);  // DELETE /api/v1/faculty/:id



export default facultyRouter;













// import express from 'express';
// import { Faculty } from '../models/FacultyModel.js';


// const router = express.Router();

// router.post('/create', async (req, res) => {
//   try {
//     const { name, email, mobileno, subject } = req.body;

//     if (!name || !email || !mobileno || !subject) {
//       return res.status(400).json({ message: 'All fields are required' });
//     }

//     const existing = await Faculty.findOne({ email });
//     if (existing) {
//       return res.status(400).json({ message: 'Faculty already exists' });
//     }

//     const faculty = new Faculty({ name, email, mobileno, subject });
//     await faculty.save();

//     res.status(201).json({ message: 'Faculty registered successfully' });
//   } catch (err) {
//     res.status(500).json({ message: 'Server error', error: err.message });
//   }
// });

// export default router;
