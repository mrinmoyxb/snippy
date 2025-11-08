const express = require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectShortURL, handleTotalClicks} = require("../controllers/urlController");

router.post("/", handleGenerateNewShortUrl);
router.get("/:shorturl", handleRedirectShortURL);
router.get("/totalclicks/:shorturl", handleTotalClicks);

module.exports = {
    URLRouter: router
}