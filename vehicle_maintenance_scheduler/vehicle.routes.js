const express = require("express");
const router = express.Router();
const { addVehicle, getVehicles } = require("./vehicle.controller");

router.post("/vehicles", addVehicle);
router.get("/vehicles", getVehicles);

console.log("ROUTES FILE LOADED - POST /vehicles registered"); 

module.exports = router;