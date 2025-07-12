const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// Create attendance
router.post('/', async (req, res) => {
  try {
    const attendance = new Attendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all attendance with employee name
router.get('/', async (req, res) => {
  try {
    const data = await Attendance.find().populate('employeeId', 'name');
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete attendance
router.delete('/:id', async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update attendance
router.put('/:id', async (req, res) => {
  try {
    const updated = await Attendance.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Get attendance by employeeId
router.get('/user/:employeeId', async (req, res) => {
    try {
      const { employeeId } = req.params;
      const data = await Attendance.find({ employeeId })
        .populate('employeeId', 'name')
        .exec();
      if (data.length === 0) {
        return res.status(404).json({ message: 'No attendance records found for this user.' });
      }
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  

module.exports = router;
