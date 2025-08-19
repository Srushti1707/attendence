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
} from "../controller/ManageFacultyController.js";

const manageFacultyRouter = express.Router();

// ✅ Create Faculty
manageFacultyRouter.post("/create-managefaculty", createFaculty);

// ✅ Get All Faculties
manageFacultyRouter.get("/get-managefaculty", getAllFaculty);

// ✅ Get Faculty by ID (Using Path param for clarity)
manageFacultyRouter.get("/get-managefaculty/:id", getFacultyById);

// ✅ Update Faculty by ID (Using Path param)
manageFacultyRouter.put("/update-managefaculty/:id", updateFaculty);

// ✅ Delete Faculty by ID (Using Path param)
manageFacultyRouter.delete("/delete-managefaculty/:id", deleteFaculty);

export default manageFacultyRouter;

