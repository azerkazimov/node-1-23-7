const userModel = require("../model/user.model");

const getUserHandler = async (req, res) => {
  try {
    console.log('Getting user profile for:', req.user);

    const user = await userModel.findById(req.user.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ data: user });
  } catch (error) {
    console.error("Can't find user", error);
    res.status(500).json({ message: "Server error" });
  }
};

const patchUserHandler = async (req, res) => {
  try {
    const { bio, avatarUrl, sosialLinks } = req.body;

    const user = await userModel
      .findByIdAndUpdate(
        req.user.userId,
        { bio, avatarUrl, sosialLinks },
        { new: true }
      )
      .select("-password");

    res.json({ data: user });
  } catch (error) {
    console.error("Can't update user", error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteUserHandler = async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.user.userId);
    res.json({ message: "User deleted" });
  } catch (error) {
    console.error("Can't delete user", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all users (admin only)
const getAllUsersHandler = async (req, res) => {
  try {
    const users = await userModel.find({}).select("-password");
    res.json({ data: users });
  } catch (error) {
    console.error("Can't get users", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Change user role (super admin only)
const changeUserRoleHandler = async (req, res) => {
  try {
    const { userId, newRole } = req.body;
    
    // Validate role
    if (!['client', 'admin'].includes(newRole)) {
      return res.status(400).json({ 
        message: "Invalid role. Only 'client' and 'admin' roles can be assigned." 
      });
    }

    // Prevent changing super admin role
    const targetUser = await userModel.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (targetUser.role === 'super_admin') {
      return res.status(403).json({ 
        message: "Cannot change super admin role" 
      });
    }

    // Update user role
    const updatedUser = await userModel
      .findByIdAndUpdate(
        userId,
        { role: newRole, updatedAt: Date.now() },
        { new: true }
      )
      .select("-password");

    res.json({ 
      message: `User role updated to ${newRole}`,
      data: updatedUser 
    });
  } catch (error) {
    console.error("Can't change user role", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getUserHandler,
  patchUserHandler,
  deleteUserHandler,
  getAllUsersHandler,
  changeUserRoleHandler,
};
