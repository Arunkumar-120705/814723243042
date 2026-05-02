const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const logger = require("./logging_middleware/logger");
const vehicleRoutes = require("./vehicle_maintenance_scheduler/vehicle.routes");
const notificationRoutes = require("./notification_app_be/notification.routes");



const app = express();


app.use(express.json());
app.use(logger);
console.log("Vehicle routes loaded");
app.use("/api", vehicleRoutes);
app.use("/api", notificationRoutes);

app.get("/", (req, res) => {
  res.send("server is working fine");
});


app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.url}` });
});

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});