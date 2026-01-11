const router = require("express").Router();
const authController = require("../controllers/auth.controller");
const auth = require("../middlewares/auth.middleware");

// Auth routes
router.post("/register", authController.register);
router.post("/login", authController.login);

// Protected route
router.get("/profile", auth, authController.profile);

// Token refresh
router.post("/refresh", authController.refresh);

// Logout
router.post("/logout", authController.logout);

module.exports = router;
