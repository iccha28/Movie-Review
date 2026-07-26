const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { createUser, findUserByEmail, getAllUser, updateUserRole, deleteUserById } = require("../model/userModel");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_this";

// Register User
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "All fields are required",
      });
    }

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
      return res.status(400).json({
        error: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await createUser(name, email, hashedPassword);

    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("REGISTER ERROR:");
    console.error(err);

    res.status(500).json({
      error: err.message,
      stack: err.stack,
    });
  }
};

// Login User
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }

    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        error: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("LOGIN ERROR:");
    console.error(err);

    res.status(500).json({
      error: err.message,
      stack: err.stack,
    });
  }
};

// Admin: Get all users
const getAllUsers = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        error: "Only admins can view all users",
      });
    }

    const users = await getAllUser();

    res.json({
      message: "Users fetched successfully",
      users: users.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
      })),
    });
  } catch (err) {
    console.error("GET ALL USERS ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

// Admin: Update user role
const updateUserRoleAdmin = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        error: "Only admins can update user roles",
      });
    }

    const { userId } = req.params;
    const { role } = req.body;

    if (!role || !["user", "admin"].includes(role)) {
      return res.status(400).json({
        error: "Role must be either 'user' or 'admin'",
      });
    }

    const updatedUser = await updateUserRole(userId, role);

    res.json({
      message: "User role updated successfully",
      user: {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    });
  } catch (err) {
    console.error("UPDATE USER ROLE ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

// Admin: Delete user
const deleteUserAdmin = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== "admin") {
      return res.status(403).json({
        error: "Only admins can delete users",
      });
    }

    const { userId } = req.params;

    if (parseInt(userId) === req.user.id) {
      return res.status(400).json({
        error: "You cannot delete your own account",
      });
    }

    await deleteUserById(userId);

    res.json({
      message: "User deleted successfully",
    });
  } catch (err) {
    console.error("DELETE USER ERROR:", err);
    res.status(500).json({
      error: err.message,
    });
  }
};

module.exports = {
  register,
  login,
  getAllUsers,
  updateUserRoleAdmin,
  deleteUserAdmin,
};
