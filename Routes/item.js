const express = require ("express")
const Users=require("../Schdata/schma")
const UsersData=express.Router()

UsersData.post("/users", async (req, res) => {
  const usersss = new Users(req.body)
  console.log(usersss)
  const saveddata = await usersss.save()
  if (saveddata) {
    res.status(200).json({
      message: "User Signup Successfully",
      allproduct: saveddata
    })
  }
})

UsersData.get("/alldata", async (req, res) => {
    const alldata = await Users.find({})
    res.json({
      "Products":alldata
    })
});

module.exports = UsersData 