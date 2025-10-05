const User = require("../Models/Mongoosemodels");
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("profileImage");

    res.json({
      success: true,
      fullname: user.fullname,
      email: user.email,
      profileImage: user.profileImage ? user.profileImage.imageURL : null,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getUserProfile };
