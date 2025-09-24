const express = require("express")
const route = express.Router();
const Users = require('../Schdata/schma')

route.post("/product/add", async (req, res) => {
  const Productsadd = new Users(req.body)
  const saveddata = await Productsadd.save()
  if (saveddata) {
    res.status(200).json({
      message: "Product add Successfully",
      allproduct: saveddata
    })
  }
})

route.get("/alldata", async (req, res) => {
    const alldata = await Users.find({})
    res.json({
      "Products":alldata
    })
});

module.exports = route 