// server/models/Notice.js
import mongoose from 'mongoose';

const noticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['Admin', 'Faculty', 'Student'],
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  }
});

export const Notice = mongoose.model('Notice', noticeSchema);
