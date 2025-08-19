import express from 'express';
import { getAdminDashboardStats } from '../controller/AdminDashboardController.js';

const adminRouter = express.Router();

// ✅ Admin dashboard stats route (GET request)
adminRouter.get('/get-dashboard', getAdminDashboardStats);

export default adminRouter;                