const express = require("express");
const router = express.Router();

const {
  getUserHandler,
  patchUserHandler,
} = require("../controllers/user.controller");
const muller = require("../config/multer");

router
  .route("/")
  .get(getUserHandler)
  .patch(muller.single("avatar"), patchUserHandler);

module.exports = router;
