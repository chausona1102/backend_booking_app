const paypalService = require("../services/paypal.service");

const createOrder = async (req, res) => {
  try {
    const { amount, currency, description } = req.body;
    if (!amount) return res.status(400).json({ message: "Amount is required" });

    const result = await paypalService.createOrder({
      amount,
      currency,
      description,
    });
    res.status(201).json(result);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Create order failed", error: error.message });
  }
};

const captureOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const result = await paypalService.captureOrder(orderId);

    // TODO: Lưu transaction vào DB tại đây
    // await TransactionModel.create({ ...result, userId: req.user.id });

    res.json(result);
  } catch (error) {
    console.error("Capture error detail:", error.message); // 👈 thêm
    console.error("Capture error status:", error.statusCode);
    res
      .status(500)
      .json({ message: "Capture order failed", error: error.message });
  }
};

const refundOrder = async (req, res) => {
  try {
    const { captureId } = req.params;
    const { amount } = req.body;
    const result = await paypalService.refundCapture(captureId, amount);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Refund failed", error: error.message });
  }
};

module.exports = { createOrder, captureOrder, refundOrder };
