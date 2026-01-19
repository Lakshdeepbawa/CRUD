const router = require("express").Router();

const { register, login, getUsers, deleteUsers, updateUsers} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.get("/", getUsers); 
router.delete("/:id",deleteUsers)
router.put("/:id",updateUsers)

module.exports = router;