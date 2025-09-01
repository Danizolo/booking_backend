/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 06/07/2024 - 19:40:53
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 06/07/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
const express = require("express");
const cors = require("cors");
const app = express();
const port = 1000;
const bodyparser = require("body-parser");
const auth = require("./Middleware/Auth");
const travelAgencyRoute = require("./Routes/Admin/TravelAgencyRoute");
const authenticationRoute = require("./Routes/AuthenticationRoute");
require("dotenv").config();

app.get("/", (req, res) => {
  res.send("Booking.com API");
});

app.use(cors({ origin: "http://localhost:3000" }));
app.listen(port, () => {
  console.log("Server is running on port " + port);
});

app.use(bodyparser.json());

app.use("/admin", auth.verifyToken, travelAgencyRoute);
app.use("/user", authenticationRoute);
