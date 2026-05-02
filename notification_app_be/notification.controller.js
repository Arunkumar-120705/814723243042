let notifications = [];
const log = require("../logging_middleware/log");
exports.addNotification = (req, res) => {
  try {
    const data = req.body;
    notifications.push(data);
    log("backend", "info", "controller", "Notification added");
    res.json({
      message: "Notification stored",
      data
    });
  } catch (err) {
    log("backend", "error", "controller", "Error adding notification");
    res.status(500).json({ error: err.message });
  }
};
exports.getNotifications = (req, res) => {
  try {
    log("backend", "info", "controller", "Fetched notifications");

    res.json(notifications);
  } catch (err) {
    log("backend", "error", "controller", "Error fetching notifications");
    res.status(500).json({ error: err.message });
  }
};