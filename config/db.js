const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(
      "mongodb+srv://musadiqblouch:abc123abc@myfirstdb.7hl3whz.mongodb.net/users",
    );
    console.log("mongoDB is connected");
  } catch (err) {
    console.log(err.message);
    process.exit(1);
  }
};
module.exports = connectDB;
