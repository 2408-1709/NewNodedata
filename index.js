const express = require("express");
const bodyParser = require("body-parser");
require("./mongo/mon");
const cors = require("cors");
const Newserver = express();
const port = 8000;

const ok = require ("./Routes/ok",)
Newserver.use("/ok",ok)

const item = require("./Routes/item")
Newserver.use("/item", item)

// const birds = require("./Routes/birds")
// Newserver.use("/birds", birds)

Newserver.use(cors({ origin: "*" }));
Newserver.use(bodyParser.json());
Newserver.use(express.json());

Newserver.listen(port, () => {
  console.log(`Server started at port http://localhost:${port}`);
});
