const express = require("express");

const router = express.Router();
const {
  getUsersHandler,
  postUsersHandler,
  getUserHandler,
  deleteUserHandler,
} = require("../controllers/users");

router.route("/").get(getUsersHandler).post(postUsersHandler);
router
  .route("/:usersId")
  .get(getUserHandler)
  .delete(deleteUserHandler);

module.exports = router;
