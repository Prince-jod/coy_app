const express = require("express");
const router = express.Router();

const { postSwipe } = require("../controllers/swipeController");

router.post("/:userId", postSwipe);

module.exports = router;