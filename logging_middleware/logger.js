const log = require("./log");
const logger = (req, res, next) => {
  try {
    log("backend", "info", "route", `${req.method} ${req.url} called`);
  } catch (err) {
    console.log("Logger error:", err.message);
  }

  next();
};

module.exports = logger;