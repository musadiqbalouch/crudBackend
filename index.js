const express = require("express");
const connectDB = require("./config/db");

const userRoutes = require("./routes/productroutes");

const app = express();
const port = 5000;
const cors = require("cors");
app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", userRoutes);

app.listen(port, () => {
  console.log("server is up");
});
