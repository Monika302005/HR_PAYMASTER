const Enquiry = require("../models/Enquiry");
const createSubmissionRouter = require("../utils/createSubmissionRouter");

module.exports = createSubmissionRouter({
  Model: Enquiry,
  label: "Enquiry",
  emptyMessage: "No Enquiry found",
  requiredFields: ["name", "email", "query"],
  optionalFields: ["productCode"],
});
