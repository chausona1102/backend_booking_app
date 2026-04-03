const checkoutSdk = require("@paypal/checkout-server-sdk");

const environment = () => {
  const { PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, PAYPAL_MODE } = process.env;
  return PAYPAL_MODE === "live"
    ? new checkoutSdk.core.LiveEnvironment(
        PAYPAL_CLIENT_ID,
        PAYPAL_CLIENT_SECRET
      )
    : new checkoutSdk.core.SandboxEnvironment(
        PAYPAL_CLIENT_ID,
        PAYPAL_CLIENT_SECRET
      );
};

const paypalClient = () => new checkoutSdk.core.PayPalHttpClient(environment());

module.exports = { paypalClient };
