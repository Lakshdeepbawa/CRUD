const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const ctrl = require("../controllers/patientController");

router.post("/", auth, ctrl.addPatient);
router.get("/", auth, ctrl.getPatients);
router.put("/:id", auth, ctrl.updatePatient);
router.delete("/:id", auth, ctrl.deletePatient);

module.exports = router;
