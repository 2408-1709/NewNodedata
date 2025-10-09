const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://vikasshekhawat7778_db_user:wnN1YPYI8GEjtXOp@cluster0.nboec7k.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",{
  family : 4,
})
  .then(() => console.log(" MongoDB connected successfully"))
  .catch((err) => console.log(" MongoDB not connected:", err));
// wnN1YPYI8GEjtXOp
// vikasshekhawat7778_db_user