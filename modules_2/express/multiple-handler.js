const express = require("express");

const app = express();
const PORT = 3213;

const firstHandler = (req, res) => {
    console.log("first handler");
    res.send("response from Express");
};
const secondHandler = (req, res, next) => {
    console.log("second handler");
    next();
};

app.get("/", secondHandler, firstHandler);

app.listen(PORT, () => {
  console.log("Server is running on port 3213");
});
