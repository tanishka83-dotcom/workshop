const express = require("express");
const protect = require("../middleware/authMiddleware");
const { updateProfile, deleteProfile, saveUserProfile, getUserProfile } = require("../controller/profileController");

const router = express.Router();

router.put("/", protect, updateProfile);
router.delete("/", protect, deleteProfile);
router.post("/", protect, saveUserProfile);
router.get("/", protect, getUserProfile);

module.exports = router;
