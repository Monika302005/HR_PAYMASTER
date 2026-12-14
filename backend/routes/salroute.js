const express = require("express");
const salrouter = express.Router();
const Salary=require('../models/Salary')

salrouter.post("/", async (req, res) => {
    try {
        const result = await Salary.create(req.body);
        return res.send({ msg: "Success",user:result });
    } catch (error) {
        return res.status(500).send({ msg: "Internal Server Error" });
    }
  });
  salrouter.get("/getsal", async (req, res) => {
    try {
        const result = await Salary.find();
        return res.send({ sal:result });
    } catch (error) {
        return res.status(500).send({ msg: "Internal Server Error",err:error });
    }
    });
  salrouter.get("/getsal/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const result = await Salary.find({eid:id});
        return res.send({ sal:result,msg:"Success" });
    } catch (error) {
        return res.status(500).send({ msg: "Internal Server Error",err:error });
    }
    });

salrouter.patch("/send/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await Salary.findByIdAndUpdate(id, req.body, { new: true });
    if (!result) {
      return res.status(404).send({ msg: "Salary record not found" });
    }
    return res.send({ msg: "Success" });
  } catch (error) {
    return res.status(500).send({ msg: "Error Updating Salary" });
  }
});

// Edit Salary
salrouter.patch("/edit/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await Salary.findByIdAndUpdate(id, req.body, { new: true });
    if (!result) {
      return res.status(404).send({ msg: "Salary record not found" });
    }
    return res.send({ msg: "Success" });
  } catch (error) {
    return res.status(500).send({ msg: "Error Updating Salary" });
  }
});

// Delete Salary
salrouter.delete("/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await Salary.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).send({ msg: "Salary record not found" });
    }
    return res.send({ msg: "Success" });
  } catch (error) {
    return res.status(500).send({ msg: "Error Deleting Salary" });
  }
});

module.exports=salrouter;