require("dotenv").config();
// Route decides WHAT URL and HTTP method.

const express = require("express");
const router = express.Router();

const { shortenUrl, redirectUrl, getStats, deleteUrl, updateUrl } =
             require("../controllers/urlController");
const validateUrl=require("../middleware/validateUrl.js");
const shortenLimiter = require("../middleware/rateLimiter.js");
const validateUpdateUrl=require("../middleware/validateUpdateUrl.js");

router.post("/shorten",shortenLimiter,validateUrl, shortenUrl);

router.get("/stats/:shortCode", getStats);

router.get("/:shortCode", redirectUrl);

router.patch("/:shortCode",validateUpdateUrl, validateUrl, updateUrl);

router.delete("/:shortCode", deleteUrl);

module.exports = router;
