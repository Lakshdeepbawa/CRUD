const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

// 1. REGISTER
exports.register = async (req, res) => {
  const { name, email, password } = req.body;

  // STOP the error before it happens: check if password exists
  if (!password) {
    return res.status(400).json("Error: Please provide Full Deatils in the request body.");
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    db.query(
      "INSERT INTO users (name, email, password) VALUES (?,?,?)",
      [name, email, hash],
      (err) => {
        if (err) return res.status(400).json(err);
        res.json("User registered");
      }
    );
  } catch (err) {
    res.status(500).json("Internal Server Error during hashing");
  }
};

// 2. LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  if (!password || !email) {
    return res.status(400).json("Error: Email and Password are required.");
  }

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(400).json("User not found");

    const match = await bcrypt.compare(password, result[0].password);
    if (!match) return res.status(400).json("Wrong password");

    const token = jwt.sign({ id: result[0].id }, process.env.JWT_SECRET);
    res.json({ token });
  });
};

// 3. FORGOT PASSWORD
exports.forgotPassword = (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json("Email is required");

  const token = crypto.randomBytes(20).toString("hex");
  const expire = new Date(Date.now() + 3600000); 

  db.query(
    "UPDATE users SET reset_token = ?, reset_expire = ? WHERE email = ?",
    [token, expire, email],
    (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.affectedRows === 0) return res.status(404).json("Email not found");
      res.json({ message: "Reset token generated", token });
    }
  );
};

// 4. RESET PASSWORD
exports.resetPassword = (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  // STOP the error: check if newPassword exists
  if (!newPassword) {
    return res.status(400).json("Error: Please provide 'newPassword' in the request body.");
  }

  db.query(
    "SELECT * FROM users WHERE reset_token = ? AND reset_expire > NOW()",
    [token],
    async (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.length === 0) return res.status(400).json("Invalid or expired token");

      const hash = await bcrypt.hash(newPassword, 10);

      db.query(
        "UPDATE users SET password = ?, reset_token = NULL, reset_expire = NULL WHERE id = ?",
        [hash, result[0].id],
        (err) => {
          if (err) return res.status(500).json(err);
          res.json("Password successfully reset");
        }
      );
    }
  );
};

// 5. OTHER CRUD
exports.getUsers = (req, res) => {
  db.query("SELECT * FROM users", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

exports.deleteUsers = (req, res) => {
  db.query("DELETE FROM users WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json("user deleted");
  });
};

exports.updateUsers = (req, res) => {
  db.query(
    "UPDATE users SET name=?, email=?, password=? WHERE id=?",
    [req.body.name, req.body.email, req.body.password, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("user updated");
    }
  );
};