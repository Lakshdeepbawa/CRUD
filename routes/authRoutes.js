const router = require("express").Router();
const joiValidation = require("../middleware/joiValidation");

const {
  registerSchema,
  loginSchema,
  updateUserSchema
} = require("../validation/docterValidation");

const {
  register,
  login,
  getUsers,
  updateUsers,
  deleteUsers,
  forgotPassword,
  resetPassword
} = require("../controllers/authController");

router.post("/register", joiValidation(registerSchema), register);
router.post("/login", joiValidation(loginSchema), login);

router.get("/", getUsers);

router.put("/:id", joiValidation(updateUserSchema), updateUsers);
router.delete("/:id", deleteUsers);

router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

module.exports = router;
