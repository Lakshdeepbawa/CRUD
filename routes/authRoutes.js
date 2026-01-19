const router = require("express").Router();
const { 
  register, 
  login, 
  getUsers, 
  updateUsers, 
  deleteUsers, 
  forgotPassword, 
  resetPassword 
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.get("/", getUsers);
router.put("/:id", updateUsers);
router.delete("/:id", deleteUsers);

// Ensure ONLY forgotPassword is here
router.post("/forgot-password", forgotPassword);

// Ensure ONLY resetPassword is here
router.post("/reset-password/:token", resetPassword);

module.exports = router;