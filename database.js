const mongoose = require("mongoose");
require("dotenv").config();
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {});
    console.log(`database connected successfull`);
  } catch (error) {
    console.log(`Error connecting DB: ${error.message}`);
    process.exit(1); // Optional: Exit process on failure
  }
};

module.exports = connectDb;
