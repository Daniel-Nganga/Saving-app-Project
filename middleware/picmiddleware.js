const User = require("../Models/Mongoosemodels");
const jwt = require("jsonwebtoken");
const getUserInfoPic = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await User.findById(decoded.userId).select("_id");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    req.user = user; // Attach user to request
    next();
  } catch (error) {
    console.error("Error in getUserInfo middleware:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
module.exports = getUserInfoPic;
