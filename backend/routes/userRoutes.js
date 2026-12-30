const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware")

const {getProfile} = require("../controllers/userController");
const {updateProfile} = require("../controllers/userController");

router.get("/profile",protect,getProfile);
router.patch("/profile",protect,updateProfile);


module.exports = router;