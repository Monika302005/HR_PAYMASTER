const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    eid: { type: String, ref: "user" },
    salary: Number,
    date: String,
    month: String,
    status: String,
  },
  { timestamps: true }
);

const Salary = mongoose.model("salary", salarySchema);
module.exports = Salary;