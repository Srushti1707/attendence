// server/routes/noticeRoutes.js
import express from 'express';
import { getAllNotices, createNotice } from '../controller/noticeController.js';

const router = express.Router();

router.get('/', getAllNotices);
router.post('/', createNotice);

export default router;
