const UserModel = require("../model/user.model");

// Middleware to check if user has required role
const requireRole = (roles) => {
  return async (req, res, next) => {
    try {
      // Get user from database to get current role
      const user = await UserModel.findById(req.user.userId);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Check if user's role is in the allowed roles array
      if (!roles.includes(user.role)) {
        return res.status(403).json({ 
          message: "Access denied. Insufficient permissions." 
        });
      }

      // Add user role to request object for further use
      req.user.role = user.role;
      next();
    } catch (error) {
      console.error("Role check error:", error);
      res.status(500).json({ message: "Server error" });
    }
  };
};

// Specific middleware functions for common role checks
const requireAdmin = requireRole(['admin', 'super_admin']);
const requireSuperAdmin = requireRole(['super_admin']);
const requireClient = requireRole(['client', 'admin', 'super_admin']);

module.exports = {
  requireRole,
  requireAdmin,
  requireSuperAdmin,
  requireClient
};
