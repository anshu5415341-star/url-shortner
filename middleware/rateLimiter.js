const rateLimit = require("express-rate-limit");

const shortenLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,   //15 minutes
    max: 20,       // max 20 requests
    message: {
        error: "Too many requests, try again later"
    }
});

module.exports = shortenLimiter;

