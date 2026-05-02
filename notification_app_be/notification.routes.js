const express = require("express");
const router = express.Router();
const { addNotification, getNotifications } = require("./notification.controller");

router.post("/notifications", addNotification);
router.get("/notifications", getNotifications);

module.exports = router;