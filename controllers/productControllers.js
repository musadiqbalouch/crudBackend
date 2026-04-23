const User = require("../models/productModel");

const getUser = async (req, res) => {
  try {
    const allUsers = await User.find();

    if (!allUsers || allUsers.lenth === 0) {
      res.json({
        message: "user not found",
      });
    }
    res.status(200).json({
      success: true,
      user: allUsers,
    });
  } catch (err) {
    res.status(500).json({
      succes: false,
      message: "internal server error",
    });
  }
};

const setUser = async (req, res) => {
  // const { firstname, lastname, email, number } = req.body;
  console.log("request send ");
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json({
      user: newUser,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "user cant not be post",
    });
  }
};

const editUser = async (req, res) => {
  const { id } = req.params;
  console.log(id);
  console.log("request send ");
  try {
    const editEdit = await User.findByIdAndUpdate(id, req.body);
    if (!editEdit) {
      res.send("user not found ");
    }
    res.status(200).json({
      user: editEdit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "cant not edit product details",
    });
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.params;
  const deleteUser = await User.findByIdAndDelete(id);
  if (!deleteUser) {
    res.status(500).json({
      message: "user not found",
    });
  }
  res.status(200).json({
    success: true,
    deleteUser: deleteUser,
  });
};
module.exports = { getUser, setUser, editUser, deleteUser };
