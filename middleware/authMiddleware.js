const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json("No token, access denied");
    }

    // Verify token
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user to request
    req.user = verified;

    next(); // go to next route

  } catch (err) {
    res.status(400).json("Invalid token");
  }
};

module.exports = authMiddleware;