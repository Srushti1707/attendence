// server/controllers/noticeController.js
import { Notice } from "../models/Notice.js";

// GET /api/notices
export const getAllNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ date: -1 });
    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notices", error });
  }
};

// POST /api/notices
export const createNotice = async (req, res) => {
  try {
    const { title, message, role } = req.body;
    const newNotice = new Notice({ title, message, role });
    await newNotice.save();
    res.status(201).json(newNotice);
  } catch (error) {
    res.status(500).json({ message: "Failed to create notice", error });
  }
};
