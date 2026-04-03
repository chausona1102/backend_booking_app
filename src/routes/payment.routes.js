const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/payment.controller");

// Middleware auth nếu cần
// const { authenticate } = require('../middlewares/auth.middleware');

router.post("/create-order", paymentController.createOrder);
router.post("/capture/:orderId", paymentController.captureOrder);
router.post("/refund/:captureId", paymentController.refundOrder);

module.exports = router;
