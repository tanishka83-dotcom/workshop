const User = require("../models/user");

const updateProfile = async (req, res) => {
  try {
    const allowedFields = ["name", "rollNumber", "class", "department", "teacher", "phoneNumber"];
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one valid profile field is required.",
      });
    }

    const updatedUser = await User.findOneAndUpdate(
      { _id: req.user.id },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "Profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      data: {
        id: updatedUser._id,
        name: updatedUser.name,
        email: updatedUser.email,
        rollNumber: updatedUser.rollNumber || null,
        class: updatedUser.class || null,
        department: updatedUser.department || null,
        teacher: updatedUser.teacher || null,
        phoneNumber: updatedUser.phoneNumber || null,
      },
    });
  } catch (error) {
    console.error("Profile update error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while updating profile.",
    });
  }
};

const deleteProfile = async (req, res) => {
  try {
    const deletedUser = await User.findOneAndDelete({ _id: req.user.id });

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "Profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully.",
      data: {
        id: deletedUser._id,
        name: deletedUser.name,
        email: deletedUser.email,
        rollNumber: deletedUser.rollNumber || null,
        class: deletedUser.class || null,
        department: deletedUser.department || null,
        teacher: deletedUser.teacher || null,
        phoneNumber: deletedUser.phoneNumber || null,
      },
    });
  } catch (error) {
    console.error("Profile delete error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting profile.",
    });
  }
};

const saveUserProfile = async (req, res) => {
  try {
    const { name, rollNumber, class: className, department, teacher, phoneNumber } = req.body;

    if (!name || !rollNumber || !className || !department || !teacher || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "All profile fields are required: name, rollNumber, class, department, teacher, phoneNumber.",
      });
    }

    const user = req.user;

    user.name = name;
    user.rollNumber = rollNumber;
    user.class = className;
    user.department = department;
    user.teacher = teacher;
    user.phoneNumber = phoneNumber;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile saved successfully.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        class: user.class,
        department: user.department,
        teacher: user.teacher,
        phoneNumber: user.phoneNumber,
      },
    });
  } catch (error) {
    console.error("Profile save error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while saving profile.",
    });
  }
};

const getUserProfile = async (req, res) => {
  try {
    const user = req.user;

    return res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber || null,
        class: user.class || null,
        department: user.department || null,
        teacher: user.teacher || null,
        phoneNumber: user.phoneNumber || null,
      },
    });
  } catch (error) {
    console.error("Profile fetch error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching profile.",
    });
  }
};

module.exports = {
  updateProfile,
  deleteProfile,
  saveUserProfile,
  getUserProfile,
};
