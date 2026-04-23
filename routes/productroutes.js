const express = require("express");
const router = express.Router();

const {
  getUser,
  setUser,
  editUser,
  deleteUser,
} = require("../controllers/productControllers");

router.get("/users", getUser);
router.post("/users", setUser);
router.put("/users/:id", editUser);
router.delete("/users/:id", deleteUser);

module.exports = router;
