const Complaint = require("../models/Complaint");
const createSubmissionRouter = require("../utils/createSubmissionRouter");

module.exports = createSubmissionRouter({
  Model: Complaint,
  label: "Complaint",
  emptyMessage: "No Complain found",
  requiredFields: ["name", "email", "complaint"],
  optionalFields: ["productCode"],
});
