const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const UserModel = require("../model/user.model");
require("dotenv").config();

const createSuperAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/your-app");
    console.log("Connected to MongoDB");

    // Check if super admin already exists
    const existingSuperAdmin = await UserModel.findOne({ role: 'super_admin' });
    if (existingSuperAdmin) {
      console.log("Super admin already exists:", existingSuperAdmin.email);
      process.exit(0);
    }

    // Create super admin credentials
    const superAdminData = {
      username: "superadmin",
      email: "superadmin@example.com",
      password: await bcrypt.hash("SuperAdmin123!", 10),
      role: "super_admin",
      bio: "System Super Administrator",
    };

    const superAdmin = new UserModel(superAdminData);
    await superAdmin.save();

    console.log("Super admin created successfully!");
    console.log("Email:", superAdminData.email);
    console.log("Password: SuperAdmin123!");
    console.log("⚠️  Please change the password after first login!");

  } catch (error) {
    console.error("Error creating super admin:", error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

// Run the script
createSuperAdmin();
