const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, hash],
    err => {
      if (err) return res.status(400).json(err);
      res.json("User registered");
    }
  );
};
exports.getUsers = (req, res) => {
  
    db.query("SELECT * FROM users", (err, data) => {
        if (err) return res.status(500).json(err);
        return res.json(data);
    });
};

exports.deleteUsers = (req, res) => {
  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    () => res.json("users deleted")
  );
};

exports.updateUsers = (req, res) => {
  db.query(
    "UPDATE users SET name=?, email=?, password=? WHERE id=?",
    [req.body.name, req.body.email, req.body.password, req.params.id], // ID moved to the end
    (err) => {
      if (err) return res.status(500).json(err); // Added error handling
      return res.json("user updated ");
    }
  );
};


exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (result.length === 0) return res.status(400).json("User not found");

    const match = await bcrypt.compare(password, result[0].password);
    if (!match) return res.status(400).json("Wrong password");

    const token = jwt.sign({ id: result[0].id }, process.env.JWT_SECRET);
    res.json({ token });
  });
};
