const Admin = require("../models/Admin");
require("dotenv").config();
const express = require("express");
const Query = require("../models/query");
const router = express.Router();

// POST route for admin login
router.post("/adminlogin", async (req, res) => {
  try {
      const { email, password } = req.body;
      const user = await Admin.findOne({ email });
      if (user) {
          if (user.password === password   ) {
              return res.send({ msg: "Login successful", id: user._id });
          } else {
              return res.send({ msg: "Invalid Password" });
          }
      } else {
          return res.send({ msg: "User does not exist" });
      }
  } catch (error) {
      return res.status(500).send({ msg: "Internal Server Error" });
  }
});


// Get all pending queries
router.get("/getallpen", async (req, res) => {
  try {
    const penquery = await Query.find({ status: "pen" });
    res.json(penquery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching pending queries" });
  }
});

// Get all processing queries
router.get("/getallpro", async (req, res) => {
  try {
    const proquery = await Query.find({ status: "pro" });
    res.json(proquery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching processing queries" });
  }
});

// Get all completed queries
router.get("/getallcomp", async (req, res) => {
  try {
    const compquery = await Query.find({ status: "com" });
    res.json(compquery);
  } catch (error) {
    res.status(500).json({ message: "Error fetching completed queries" });
  }
});

// Change query to "processing"
router.get("/changetopro/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const query = await Query.findByIdAndUpdate(
      id,
      { status: "pro" },
      { new: true }
    );
    if (!query) {
      return res.status(404).json({ message: "Query not found" });
    }
    res.json({ query, success: true });
  } catch (error) {
    res.status(500).json({ message: "Error updating query status" });
  }
});

// Change query to "completed"
router.get("/changetocomp/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const query = await Query.findByIdAndUpdate(
      id,
      { status: "com" },
      { new: true }
    );
    if (!query) {
      return res.status(404).json({ message: "Query not found" });
    }
    res.json({ query, success: true });
  } catch (error) {
    res.status(500).json({ message: "Error updating query status" });
  }
});

//get counts for pending, processing, and completed queries
router.get("/getquerycounts", async (req, res) => {
  try {
    const pendingCount = await Query.countDocuments({ status: "pen" });
    const processingCount = await Query.countDocuments({ status: "pro" });
    const completedCount = await Query.countDocuments({ status: "com" });

    res.json({
      pendingCount,
      processingCount,
      completedCount,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching query counts" });
  }
});


module.exports = router;
