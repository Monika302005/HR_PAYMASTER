const Feedback = require("../models/Feedback");
const createSubmissionRouter = require("../utils/createSubmissionRouter");

module.exports = createSubmissionRouter({
  Model: Feedback,
  label: "Feedback",
  emptyMessage: "No feedbacks found",
  requiredFields: ["name", "email", "feedback"],
});

