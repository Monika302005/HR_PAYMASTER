const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");
const userrouter = require("./routes/userRoute");
const adminRoutes = require("./routes/adminroute");
const queryRoute = require("./routes/queryRoute");
const enquiryRoutes = require('./routes/enquiryRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');
const connectmongo = require('./database/db');
const salrouter = require("./routes/salroute");
const attendanceRoutes = require('./routes/attendanceRoutes')

// Middleware
app.use(cors());
app.use(express.json());
connectmongo();

// Routes
app.use('/feedback', feedbackRoutes);
app.use('/admin', adminRoutes);
app.use('/sal', salrouter);
app.use('/enquiry', enquiryRoutes);
app.use('/complaint', complaintRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use(queryRoute);
app.use(userrouter);



//Listen
app.listen(8000)


// Instead of listening on a port, export the app
// module.exports = app;
