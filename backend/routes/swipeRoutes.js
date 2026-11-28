const express = require("express");
const router = express.Router();

const { postSwipe } = require("../controllers/swipeController");

router.post("/", postSwipe);

module.exports = router;
