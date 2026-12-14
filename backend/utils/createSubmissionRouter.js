const express = require("express");

/**
 * Create an Express router for simple form-submission resources (complaints, enquiries, feedback).
 */
function createSubmissionRouter({
  Model,
  label,
  emptyMessage,
  requiredFields,
  optionalFields = [],
}) {
  const router = express.Router();

  router.post("/submit", async (req, res) => {
    try {
      const missingField = requiredFields.find((field) => !req.body[field]);
      if (missingField) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const payload = {};
      for (const field of [...requiredFields, ...optionalFields]) {
        if (req.body[field] !== undefined) {
          payload[field] = req.body[field];
        }
      }

      const document = new Model(payload);
      await document.save();

      return res.status(201).json({ message: `${label} submitted successfully` });
    } catch (error) {
      console.error(`Error submitting ${label.toLowerCase()}:`, error);
      return res.status(500).json({ message: `Error submitting ${label.toLowerCase()}` });
    }
  });

  router.get("/", async (req, res) => {
    try {
      const items = await Model.find();
      if (!items || items.length === 0) {
        return res.status(404).json({ message: emptyMessage });
      }
      return res.status(200).json(items);
    } catch (error) {
      console.error(`Error fetching ${label.toLowerCase()} records:`, error);
      return res.status(500).json({ message: `Error fetching ${label.toLowerCase()} records` });
    }
  });

  return router;
}

module.exports = createSubmissionRouter;
