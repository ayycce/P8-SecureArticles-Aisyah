const rateLimit = require("express-rate-limit");

const generalLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 menit
  max: 60, // Limit setiap IP ke 60 request per `window` (per menit)
  standardHeaders: true, // Return rate limit info di header `RateLimit-*`
  legacyHeaders: false, // Disable header `X-RateLimit-*`
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});

module.exports = { generalLimiter };