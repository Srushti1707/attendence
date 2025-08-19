// import {Schedule} from '../models/ScheduleModel.js';

// // Create or update schedule
// export const createOrUpdateSchedule = async (req, res) => {
//   try {
//     const { department, year, day, time, subject, teacher } = req.body;

//     let schedule = await Schedule.findOne({ department, year });

//     if (!schedule) {
//       // Create new schedule
//       schedule = new Schedule({
//         department,
//         year,
//         days: [{ day, slots: [{ time, subject, teacher }] }]
//       });
//     } else {
//       const existingDay = schedule.days.find(d => d.day === day);

//       if (!existingDay) {
//         schedule.days.push({ day, slots: [{ time, subject, teacher }] });
//       } else {
//         const existingSlotIndex = existingDay.slots.findIndex(s => s.time === time);

//         if (existingSlotIndex >= 0) {
//           // Update
//           existingDay.slots[existingSlotIndex] = { time, subject, teacher };
//         } else {
//           // Add new slot
//           existingDay.slots.push({ time, subject, teacher });
//         }
//       }
//     }

//     await schedule.save();
//     res.status(200).json({ success: true, schedule });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // Get all schedules
// export const getAllSchedules = async (req, res) => {
//   try {
//     const schedules = await Schedule.find();
//     res.status(200).json({ success: true, schedules });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };

// // Get by dept & year
// export const getScheduleByDeptYear = async (req, res) => {
//   try {
//     const { department, year } = req.params;
//     const schedule = await Schedule.findOne({ department, year });
//     res.status(200).json({ success: true, schedule });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// };





import {Schedule} from '../models/ScheduleModel.js';

export const createOrUpdateSchedule = async (req, res) => {
  const { department, year, timetable } = req.body;

  try {
    let schedule = await Schedule.findOne({ department, year });

    if (schedule) {
      schedule.timetable = timetable;
      await schedule.save();
      return res.status(200).json({ success: true, message: "Schedule updated", schedule });
    }

    const newSchedule = new Schedule({ department, year, timetable });
    await newSchedule.save();
    res.status(201).json({ success: true, message: "Schedule created", schedule: newSchedule });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getScheduleByDeptYear = async (req, res) => {
  const { department, year } = req.params;

  try {
    const schedule = await Schedule.findOne({ department, year });

    if (!schedule) {
      return res.status(404).json({ success: false, message: "Schedule not found" });
    }

    res.status(200).json({ success: true, schedule: schedule.timetable });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find();
    res.status(200).json({ success: true, schedules });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
