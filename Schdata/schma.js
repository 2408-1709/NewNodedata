const mongoose = require("mongoose");

const Newdata = new mongoose.Schema({
   username:String,
   password:Number
});
const Users = mongoose.model("Users", Newdata);
module.exports = Users;