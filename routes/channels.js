const express = require("express");
const router = express.Router();
const channelController = require("../controllers/channelController");
const authMiddleware = require("../middlewares/authMiddleware");

router.get("/", authMiddleware, channelController.getAllChannels);
router.post("/", authMiddleware, channelController.createChannel);

module.exports = router;
