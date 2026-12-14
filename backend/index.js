require("dotenv").config();
const express = require("express");
const cors = require("cors");
const userrouter = require("./routes/userRoute");
const adminRoutes = require("./routes/adminroute");
const queryRoute = require("./routes/queryRoute");
const enquiryRoutes = require("./routes/enquiryRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");
const connectmongo = require("./database/db");
const salrouter = require("./routes/salroute");
const attendanceRoutes = require("./routes/attendanceRoutes");

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

if (process.env.NODE_ENV !== "test") {
  connectmongo();
}

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Routes
app.use("/feedback", feedbackRoutes);
app.use("/admin", adminRoutes);
app.use("/sal", salrouter);
app.use("/enquiry", enquiryRoutes);
app.use("/complaint", complaintRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use(queryRoute);
app.use(userrouter);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

module.exports = app;
