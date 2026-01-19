const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json("No token");
  }

  // remove Bearer
  const realToken = token.replace("Bearer ", "");

  jwt.verify(realToken, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json("Invalid token");
    }

    req.userId = decoded.id;
    next();
  });
};
