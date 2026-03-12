const jwtUtil = require("../utils/jwt");

module.exports = (req, res, next) => {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Token required" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwtUtil.verifyToken(token);

    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({ message: "Invalid token" });

  }
};