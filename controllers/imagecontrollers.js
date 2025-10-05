const upload = require("../helper/multerpic");
const cloudinary = require("../helper/cloudinary");
const ImageModel = require("../models/imagemodels");
const User = require("../Models/Mongoosemodels");

const uploaudProfileImage = async (req, res) => {
  try {
    const userId = req.user._id; // from auth middleware
    console.log("User ID:", userId);
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }
    console.log("Uploading to Cloudinary:", req.file.path);
    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "upload_Files",
    });
    console.log("Cloudinary result:", result);

    ///save the url to mangodb
    const newImage = new ImageModel({
      imageURL: result.secure_url,
      publicId: result.public_id,
    });
    const savedImage = await newImage.save();
    console.log("Saved ImageModel:", savedImage);
    // First update the user
    // Update User with ImageModel ID
    await User.findByIdAndUpdate(
      userId,
      { $set: { profileImage: savedImage._id } }, // Explicitly set profileImage
      { new: true }
    );

    const updatedUser = await User.findById(userId).populate("profileImage");
    console.log("Updated User:", updatedUser);
    ///link image to user
    if (!updatedUser) {
      console.log("User not found");
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    console.log(updatedUser);

    if (!updatedUser.profileImage) {
      console.log("Profile image not populated");
      return res
        .status(500)
        .json({ success: false, message: "Failed to link profile image" });
    }
    res.status(200).json({
      success: true,
      message: "Profile image uploaded successfully",
      user: {
        email: updatedUser.email,
        fullname: updatedUser.fullname,
        profileImage: updatedUser.profileImage,
      },
      profileImage: updatedUser.profileImage,
    });
  } catch (error) {
    console.error("Error in uploadProfileImage:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = uploaudProfileImage;
