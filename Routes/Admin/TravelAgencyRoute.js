/**
 * @description      :
 * @author           : DHANUSH
 * @group            :
 * @created          : 06/07/2024 - 20:12:06
 *
 * MODIFICATION LOG
 * - Version         : 1.0.0
 * - Date            : 06/07/2024
 * - Author          : DHANUSH
 * - Modification    :
 **/
const express = require("express");
const TravelAgencyRoute = express.Router();
const TravelAgencyController = require("../../Controllers/Admin/TravelAgencyController");

TravelAgencyRoute.get("/travel_agencies", TravelAgencyController.getAllTravelAgencies);

module.exports = TravelAgencyRoute;
