const {
  registerUser,
  loginUser,
  changePassword,
} = require("../controllers/authControllers");
const upload = require("../helper/multerpic");
const authMiddleware = require("../middleware/authMiddleware");
const getUserInfo = require("../controllers/userinforController").default;
const express = require("express");
const uploadProfileImage = require("../controllers/imagecontrollers");

const routes = express.Router();

routes.post("/register", registerUser);
routes.post("/login", loginUser);
routes.get("/me", authMiddleware, getUserInfo);
routes.post("/update-password", authMiddleware, changePassword);
routes.get("/profile", authMiddleware, getUserInfo);

routes.get("/setting", authMiddleware, getUserInfo);

routes.post(
  "/upload-profile",
  authMiddleware, // or getUserInfoPic (they are now same concept)
  upload.single("image"),
  uploadProfileImage
);
module.exports = routes;
