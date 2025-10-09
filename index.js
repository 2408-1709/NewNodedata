const express = require("express");
const bodyParser = require("body-parser");
require("./mongo/mon");
const cors = require("cors");
const UsersData = require("./Routes/users");
const Newserver = express();

Newserver.use(cors({ origin: "*" }));
Newserver.use(bodyParser.json());
Newserver.use(express.json());

Newserver.use("/user",UsersData)



const port = 8000;


Newserver.listen(port, () => {
  console.log(`Server started at port http://localhost:${port}`);
});
