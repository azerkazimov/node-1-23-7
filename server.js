const express = require("express");
const routes = require("./routes");
const { PORT } = require("./config");

const app = express();

app.use("/", routes);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});