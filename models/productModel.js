const { model, Schema } = require("mongoose");

const userSchema = new Schema({
  firstname: {
    type: String,
    required: true,
  },
  lastname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  number: {
    type: Number,
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});
const UserModel = model("User", userSchema);

module.exports = UserModel;
