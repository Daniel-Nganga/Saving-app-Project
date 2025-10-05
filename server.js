const connectDb = require("./database");
require("dotenv").config();

const path = require("path");
const express = require("express");
const registerroutes = require("./routes/registerRouters");
const imageroutes = require("./routes/imageRoutes");
const PORT = process.env.PORT || 3000;
const app = express();

//Serve static files from public folder
app.use(express.static(path.join(__dirname, "public")));

// Middleware to parse JSON
app.use(express.json());

// Connect to database
connectDb();

app.use("/api/auth", registerroutes);
//app.use("/api/upload", imageroutes);
app.listen(PORT, (error) => {
  try {
    console.log(`Listening at: http://localhost:${PORT}`);
  } catch (error) {
    console.log(`Error listening port:  ${PORT}`);
  }
});
