const express = require("express");
const Users = require("../Schdata/schma");
const UsersData = express.Router();

// POST route: create a new user
UsersData.post("/users", async (req, res) => {
  try {
    const usersss = new Users(req.body);
    console.log("New User Data:", usersss);

    const saveddata = await usersss.save();

    res.status(201).json({
      message: "User signup successfully",
      user: saveddata,
    });
  } catch (error) {
    console.error("Error while saving user:", error);
    res.status(500).json({
      message: "Error while saving user data",
      error: error.message,
    });
  }
});

// GET route: fetch all users
UsersData.get("/alldata", async (req, res) => {
  try {
    const alldata = await Users.find({});
    res.status(200).json({
      count: alldata.length,
      users: alldata,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({
      message: "Error fetching users data",
      error: error.message,
    });
  }
});

module.exports = UsersData;
