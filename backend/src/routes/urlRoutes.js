const express = require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectShortURL, handleTotalClicks, handleCustomShortURL, handleExpirationURL} = require("../controllers/urlController");
const {handleOverallMetrics} = require("../controllers/urlAnalyticsController");

router.post("/", handleGenerateNewShortUrl);
router.get("/:shorturl", handleRedirectShortURL);
router.get("/totalclicks/:shorturl", handleTotalClicks);
router.post("/customurl", handleCustomShortURL);
router.post("/setexpiry", handleExpirationURL);
router.get("/analytics/metrics", handleOverallMetrics);

module.exports = {
    URLRouter: router
}