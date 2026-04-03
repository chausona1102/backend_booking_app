const app = require("./src/app");
const { connectDB } = require("./src/config");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on 0.0.0.0:${PORT}`);
  });
});
