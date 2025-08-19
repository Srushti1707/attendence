// routes/noticeRoutes.js
import express from "express";
import Notice from "../models/Notice.js";

const router = express.Router();

// GET all
router.get("/", async (req, res) => {
  const notices = await Notice.find().sort({ createdAt: -1 });
  res.json(notices);
});

// POST
router.post("/", async (req, res) => {
  const { title, content } = req.body;
  const newNotice = new Notice({ title, content });
  await newNotice.save();
  res.status(201).json(newNotice);
});

// PUT
router.put("/:id", async (req, res) => {
  const updatedNotice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updatedNotice);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Notice.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
