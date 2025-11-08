const express = require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectShortURL, handleTotalClicks, handleCustomShortURL} = require("../controllers/urlController");

router.post("/", handleGenerateNewShortUrl);
router.get("/:shorturl", handleRedirectShortURL);
router.get("/totalclicks/:shorturl", handleTotalClicks);
router.post("/customurl", handleCustomShortURL);

module.exports = {
    URLRouter: router
}