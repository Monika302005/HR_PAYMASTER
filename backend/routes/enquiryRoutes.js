const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');


router.post('/submit', async (req, res) => {
  try {
    const { name, email, productCode, query } = req.body;
    console.log(req.body);

   
    if (!name || !email || !query) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const newEnquiry = new Enquiry({
      name,
      email,
      productCode, 
      query,
    });

    const result = await newEnquiry.save();
    console.log(result);

    res.status(201).json({ message: 'Enquiry submitted successfully' });
  } catch (error) {
    console.error('Error submitting enquiry:', error);
    res.status(500).json({ message: 'Error submitting enquiry', error });
  }
});

// GET route to view all feedbacks
router.get('/', async (req, res) => {
  try {
    // Fetch all feedbacks from the database
    const feedbacks = await Enquiry.find();  // Assuming you're using MongoDB and Mongoose

    if (!feedbacks || feedbacks.length === 0) {
      return res.status(404).json({ message: 'No Enquiry found' });
    }

    // Send the feedbacks as a JSON response
    res.status(200).json(feedbacks);
  } catch (error) {
    console.error('Error fetching feedbacks:', error.stack);  // Log full stack trace for better troubleshooting
    res.status(500).json({ message: 'Error fetching feedbacks', error: error.stack });
  }
});

module.exports = router;
