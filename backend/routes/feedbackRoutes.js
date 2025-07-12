const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');


router.post('/submit', async (req, res) => {
  try {
    const { name, email, feedback } = req.body;
    console.log(req.body);

  
    if (!name || !email || !feedback) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newFeedback = new Feedback({
      name,
      email,
      feedback,
    });

    const result = await newFeedback.save();
    console.log(result);

    res.status(201).json({ message: 'Feedback submitted successfully' });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    res.status(500).json({ message: 'Error submitting feedback', error });
  }
});


// GET route to view all feedbacks
router.get('/', async (req, res) => {
  try {
    // Fetch all feedbacks from the database
    const feedbacks = await Feedback.find();  // Assuming you're using MongoDB and Mongoose

    if (!feedbacks || feedbacks.length === 0) {
      return res.status(404).json({ message: 'No feedbacks found' });
    }

    // Send the feedbacks as a JSON response
    res.status(200).json(feedbacks);
  } catch (error) {
    console.error('Error fetching feedbacks:', error.stack);  // Log full stack trace for better troubleshooting
    res.status(500).json({ message: 'Error fetching feedbacks', error: error.stack });
  }
});

module.exports = router;

