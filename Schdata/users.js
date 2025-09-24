const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true }
});

const Users2 = mongoose.model("Users2", UserSchema);
module.exports = Users2;
