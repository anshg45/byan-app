import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "byan_super_secret";

export const authMiddleware = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { userId: "..." }
    next();
  } catch (ex) {
    res.status(400).json({ error: "Invalid token." });
  }
};
