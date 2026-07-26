import { useState, useEffect } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { get, put, del } from "../api/apiClient";
import { FiShield, FiTrash2, FiUser } from "react-icons/fi";
import "./AdminPanel.css";

const AdminPanel = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
      return;
    }

    fetchUsers();
  }, [user]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await get("/api/admin/users");
      setUsers(data.users);
      setError("");
    } catch (err) {
      setError(err.message);
      console.error("Failed to fetch users:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAdmin = async (userId, currentRole) => {
    const newRole = currentRole === "admin" ? "user" : "admin";

    if (!window.confirm(`Are you sure you want to change this user to ${newRole}?`)) {
      return;
    }

    try {
      await put(`/api/admin/users/${userId}/role`, { role: newRole });
      setUsers(
        users.map((u) =>
          u.id === userId ? { ...u, role: newRole } : u
        )
      );
    } catch (err) {
      setError("Failed to update user role: " + err.message);
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    if (!window.confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      return;
    }

    try {
      await del(`/api/admin/users/${userId}`);
      setUsers(users.filter((u) => u.id !== userId));
    } catch (err) {
      setError("Failed to delete user: " + err.message);
    }
  };

  if (loading) {
    return <div className="admin-panel loading">Loading users...</div>;
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>
          <FiShield /> Admin Panel
        </h1>
        <p>Manage users and roles</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td className="role-cell">
                  <span className={`role-badge ${u.role}`}>
                    {u.role === "admin" ? <FiShield /> : <FiUser />}
                    {u.role.charAt(0).toUpperCase() + u.role.slice(1)}
                  </span>
                </td>
                <td>{new Date(u.created_at).toLocaleDateString()}</td>
                <td className="actions-cell">
                  <button
                    className="toggle-admin-btn"
                    onClick={() => handleToggleAdmin(u.id, u.role)}
                    title={u.role === "admin" ? "Remove admin" : "Make admin"}
                  >
                    {u.role === "admin" ? "Remove Admin" : "Make Admin"}
                  </button>
                  {u.id !== user.id && (
                    <button
                      className="delete-user-btn"
                      onClick={() => handleDeleteUser(u.id, u.name)}
                      title="Delete user"
                    >
                      <FiTrash2 /> Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="no-users">
          <p>No users found</p>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
