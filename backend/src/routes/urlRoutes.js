const express = require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectShortURL} = require("../controllers/urlController");

router.post("/", handleGenerateNewShortUrl);
router.get("/:shortURL", handleRedirectShortURL);

module.exports = {
    URLRouter: router
}