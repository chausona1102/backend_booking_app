const checkoutSdk = require("@paypal/checkout-server-sdk");
const { paypalClient } = require("../config/paypal.config");

const createOrder = async ({
  amount,
  currency = "USD",
  description = "Payment",
}) => {
  const request = new checkoutSdk.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        description,
        amount: { currency_code: currency, value: String(amount) },
      },
    ],
    application_context: {
      return_url: process.env.PAYPAL_RETURN_URL,
      cancel_url: process.env.PAYPAL_CANCEL_URL,
      brand_name: process.env.APP_NAME || "My Shop",
      user_action: "PAY_NOW",
    },
  });
  const order = await paypalClient().execute(request);
  const approvalUrl = order.result.links.find((l) => l.rel === "approve")?.href;
  return { orderId: order.result.id, approvalUrl };
};

const captureOrder = async (orderId) => {
  const request = new checkoutSdk.orders.OrdersCaptureRequest(orderId);
  request.requestBody({});

  const capture = await paypalClient().execute(request);
  const result = capture.result;

  if (result.status !== "COMPLETED") {
    throw new Error(`Payment not completed. Status: ${result.status}`);
  }

  const captureDetails = result.purchase_units[0].payments.captures[0];
  return {
    transactionId: captureDetails.id,
    amount: captureDetails.amount.value,
    currency: captureDetails.amount.currency_code,
    status: result.status,
    payerId: result.payer.payer_id,
    payerEmail: result.payer.email_address,
  };
};

const refundCapture = async (captureId, amount = null) => {
  const request = new checkoutSdk.payments.CapturesRefundRequest(captureId);

  if (amount) {
    request.requestBody({
      amount: { value: String(amount), currency_code: "USD" },
    });
  }

  const refund = await paypalClient().execute(request);
  return { refundId: refund.result.id, status: refund.result.status };
};

module.exports = { createOrder, captureOrder, refundCapture };
