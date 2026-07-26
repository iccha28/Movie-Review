const express = require("express");
const router = express.Router();

const { register, login, getAllUsers, updateUserRoleAdmin, deleteUserAdmin } = require("../controller/userController");
const { verifyToken } = require("../middleware/verifyToken");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected admin routes
router.get("/admin/users", verifyToken, getAllUsers);
router.put("/admin/users/:userId/role", verifyToken, updateUserRoleAdmin);
router.delete("/admin/users/:userId", verifyToken, deleteUserAdmin);

module.exports = router;