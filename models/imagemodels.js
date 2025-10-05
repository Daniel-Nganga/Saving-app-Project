const mongoose = require("mongoose");

const ImageSchema = new mongoose.Schema({
  imageURL: { type: String, required: true },
  publicId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Image = mongoose.model("Image", ImageSchema);
module.exports = Image;
