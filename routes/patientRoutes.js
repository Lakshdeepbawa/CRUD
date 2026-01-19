const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const patientController = require("../controllers/patientController");

router.post("/", auth, patientController.addPatient);
router.get("/", auth, patientController.getPatients);
router.put("/:id", auth, patientController.updatePatient);
router.delete("/:id", auth, patientController.deletePatient);

module.exports = router;
