const express = require("express");
const router = express.Router();
const User=require('../models/User')


router.post("/", async (req, res) => {
  try {
    const result = await User.create(req.body);
    const user =
      typeof result.toObject === "function" ? result.toObject() : { ...result };
    delete user.password;
    return res.send({ msg: "Success", user });
  } catch (error) {
    return res.status(500).send({ msg: "Internal Server Error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      if (user.password === password) {
        if (user.status == "u") {
          return res.send({ msg: "Login Success", id: user._id });
        } else {
          return res.send({ msg: "Not Approved by Admin" });
        }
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

router.get("/", async (req, res) => {
  try {
    const result = await User.find().select("-password");
    return res.send(result);
  } catch (error) {
    return res.status(500).send({ msg: "Internal Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await User.findById(id).select("-password");
    if (result) {
      return res.json(result);
    } else {
      return res.status(404).json({ msg: "User not found" });
    }
  } catch (error) {
    return res.status(500).json({ msg: "Internal Server Error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await User.findByIdAndUpdate(id, req.body, { new: true });
    if (!result) {
      return res.status(404).json({ msg: "User not found" });
    }
    return res.send({ msg: "Success" });
  } catch (error) {
    return res.status(500).send({ msg: "Internal Server Error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await User.findByIdAndDelete(id);
    if (!result) {
      return res.status(404).json({ msg: "User not found" });
    }
    return res.send({ msg: "Success" });
  } catch (error) {
    return res.status(500).send({ msg: "Internal Server Error" });
  }
});



  module.exports=router;