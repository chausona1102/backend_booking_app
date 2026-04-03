const express = require("express");
const router = express.Router();
const {
  createNotificationController,
  findAllNotification,
  findByUserIdController,
  deleteNotificationController,
  deleteAllController,
} = require("../controllers/notification.controller");

router.post("/", createNotificationController);
router.get("/", findAllNotification);
router.get("/user/:userId", findByUserIdController);
router.delete("/:id", deleteNotificationController);
router.delete("/", deleteAllController);

module.exports = router;
