const express = require("express");

const uploadProfileImage = require("../controllers/imagecontrollers");
const getUserInfoPic = require("../middleware/picmiddleware");
const upload = require("../helper/multerpic");

const router = express.Router();

router.post(
  "/upload-profile",
  getUserInfoPic,
  upload.single("image"),
  uploadProfileImage
);
module.exports = router;
