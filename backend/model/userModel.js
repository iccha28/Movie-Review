const pool = require("../Database/db");

// Create User
const createUser = async (name, email, password, image = null) => {
  const result = await pool.query(
    "INSERT INTO users (name, email, password, image) VALUES ($1, $2, $3, $4) RETURNING *",
    [name, email, password, image]
  );

  return result.rows[0];
};

// Find User by Email
const findUserByEmail = async (email) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = $1",
    [email]
  );

  return result.rows[0];
};

// Get All Users
const getAllUser = async () => {
  const result = await pool.query("SELECT * FROM users");
  return result.rows;
};

// Search User
const searchUser = async (keyword) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE name ILIKE $1 OR email ILIKE $1",
    [`%${keyword}%`]
  );

  return result.rows;
};

// Get User By ID
const getUserById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE id = $1",
    [id]
  );

  return result.rows[0];
};

// Delete User
const deleteUserById = async (id) => {
  await pool.query(
    "DELETE FROM users WHERE id = $1",
    [id]
  );
};

// Update User
const updateById = async (id, name, email, password, image) => {
  const result = await pool.query(
    "UPDATE users SET name=$1, email=$2, password=$3, image=$4 WHERE id=$5 RETURNING *",
    [name, email, password, image, id]
  );

  return result.rows[0];
};

// Update User Role (Admin function)
const updateUserRole = async (id, role) => {
  const result = await pool.query(
    "UPDATE users SET role=$1 WHERE id=$2 RETURNING *",
    [role, id]
  );

  return result.rows[0];
};

// Get User Count
const getUserCount = async () => {
  const result = await pool.query("SELECT COUNT(*) FROM users");
  return parseInt(result.rows[0].count);
};

module.exports = {
  createUser,
  findUserByEmail,
  updateById,
  deleteUserById,
  getAllUser,
  getUserById,
  searchUser,
  updateUserRole,
  getUserCount,
};