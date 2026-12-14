
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
  },
  querycount: {
    type: Number,
    default: 0,
  },
  status: {
    type: String,
    default: "u",
  },
});

const User = mongoose.model("user", userSchema);
module.exports = User;
