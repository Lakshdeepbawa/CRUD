const db = require("../config/db");

exports.addPatient = (req, res) => {
  const { name, age, disease } = req.body;
  db.query(
    "INSERT INTO patients (name,age,disease,user_id) VALUES (?,?,?,?)",
    [name, age, disease, req.userId],
    () => res.json("Patient added")
  );
};

exports.getPatients = (req, res) => {
  db.query(
    "SELECT * FROM patients WHERE user_id=?",
    [req.userId],
    (err, data) => res.json(data)
  );
};

exports.updatePatient = (req, res) => {
  db.query(
    "UPDATE patients SET id=?, name=?,age=?,disease=? WHERE id=?",
    [req.body,req.body.name, req.body.age, req.body.disease, req.params.id],
    () => res.json("Patient updated")
  );
};

exports.deletePatient = (req, res) => {
  db.query(
    "DELETE FROM patients WHERE id=?",
    [req.params.id],
    () => res.json("Patient deleted")
  );
};
