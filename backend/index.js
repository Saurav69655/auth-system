const express = require("express");
const cookieParser = require("cookie-parser");

require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
  credentials: true
}));

app.use(express.json());

app.use(cookieParser());

app.use("/auth", require("./routes/auth.routes"));

app.listen(3000, () => console.log("Backend running on port 3000"));
