const express = require("express");
const router = express.Router();

const {
  getUserHandler,
  patchUserHandler,
  deleteUserHandler,
  getAllUsersHandler,
  changeUserRoleHandler,
} = require("../controllers/user.controller");
const upload = require("../config/multer");
const { requireAdmin, requireSuperAdmin } = require("../middleware/role.middleware");

router
  .route("/me")
  .get(getUserHandler)
  .patch(upload.single("avatar"), patchUserHandler)
  .delete(deleteUserHandler);

// Admin routes
router.get("/all", requireAdmin, getAllUsersHandler);

// Super admin routes
router.patch("/role", requireSuperAdmin, changeUserRoleHandler);

module.exports = router;
