const log = require("../logging_middleware/log");

let vehicles = [];

exports.addVehicle = async (req, res) => {
  try {
    console.log("BODY RECEIVED:", req.body);

    const vehicle = req.body;
    vehicles.push(vehicle);

    await log("backend", "info", "controller", "Vehicle added");

    res.status(201).json({
      message: "Vehicle added",
      data: vehicle
    });
  } catch (err) {
    await log("backend", "error", "controller", "Error adding vehicle");
    res.status(500).json({ error: err.message });
  }
};

exports.getVehicles = async (req, res) => {
  try {
    await log("backend", "info", "controller", "Fetched vehicles");
    res.json(vehicles);
  } catch (err) {
    await log("backend", "error", "controller", "Error fetching vehicles");
    res.status(500).json({ error: err.message });
  }
};