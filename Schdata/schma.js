const mongoose = require("mongoose");

const Newdata = new mongoose.Schema({
    title: String,
    price: Number
});
const Users = mongoose.model("Users", Newdata);
module.exports = Users;
