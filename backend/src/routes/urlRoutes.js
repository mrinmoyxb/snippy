const express = require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectShortURL, handleTotalClicks, handleCustomShortURL, handleExpirationURL} = require("../controllers/urlController");

router.post("/", handleGenerateNewShortUrl);
router.get("/:shorturl", handleRedirectShortURL);
router.get("/totalclicks/:shorturl", handleTotalClicks);
router.post("/customurl", handleCustomShortURL);
router.post("/setexpiry", handleExpirationURL);

module.exports = {
    URLRouter: router
}