const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

router.post('/submit', async (req, res) => {
  try {
    const { name, email, productCode, complaint } = req.body;
    console.log(req.body);

    if (!name || !email || !complaint) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newComplaint = new Complaint({
      name,
      email,
      productCode, 
      complaint,
    });

    const result = await newComplaint.save();
    console.log(result);

    res.status(201).json({ message: 'Complaint submitted successfully' });
  } catch (error) {
    console.error('Error submitting complaint:', error);
    res.status(500).json({ message: 'Error submitting complaint', error });
  }
});


// GET route to view all feedbacks
router.get('/', async (req, res) => {
  try {
    // Fetch all feedbacks from the database
    const feedbacks = await Complaint.find();  // Assuming you're using MongoDB and Mongoose

    if (!feedbacks || feedbacks.length === 0) {
      return res.status(404).json({ message: 'No Complain found' });
    }

    // Send the feedbacks as a JSON response
    res.status(200).json(feedbacks);
  } catch (error) {
    console.error('Error fetching feedbacks:', error.stack);  // Log full stack trace for better troubleshooting
    res.status(500).json({ message: 'Error fetching feedbacks', error: error.stack });
  }
});

module.exports = router;
