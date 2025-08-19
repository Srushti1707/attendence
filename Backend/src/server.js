// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import authRouter from "./routes/AuthRoute.js";
// import facultyRouter from "./routes/FacultyRoute.js";
// import noticeRoutes from './routes/noticeRoutes.js';
// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/v1/auth", authRouter);
// app.use("/api/v1/faculty",facultyRouter );
// app.use('/api/notices', noticeRoutes);

// // MongoDB Connection
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("✅ MongoDB connected");
//     app.listen(5000, () => console.log("🚀 Server running on port 5000"));
//   })
//   .catch((err) => console.error("❌ MongoDB connection error:", err));



import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Existing routes
import authRouter from "./routes/AuthRoute.js";
import facultyRouter from "./routes/FacultyRoute.js";
import noticeRoutes from './routes/noticeRoutes.js';
import ManageClassRoute from "./routes/ManageClassRoute.js";
// 👇 New Schedule route import
import scheduleRoutes from './routes/ScheduleRoute.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/faculty", facultyRouter);
app.use("/api/notices", noticeRoutes);

// 👇 Add Schedule route
app.use("/api/v1/schedule", scheduleRoutes);
app.use("/api/v1/classes",ManageClassRoute);
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
