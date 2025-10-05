const getUserInfo = async (req, res) => {
  try {
    // req.user is guaranteed to exist because authMiddleware ran before this
    return res.status(200).json({
      success: true,
      fullname: req.user.fullname,
      email: req.user.email,
      profileImage: req.user.profileImage || null,
    });
  } catch (err) {
    console.error("Error fetching user info:", err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

export default getUserInfo;
