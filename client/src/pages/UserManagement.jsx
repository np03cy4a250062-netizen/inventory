import { useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function UserManagement() {
  const { username: currentUsername } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ username: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { loadUsers(); }, []);

  async function loadUsers() {
    try {
      const res = await api.get('/auth/users');
      setUsers(res.data);
    } catch (err) {
      setServerError('Failed to load users.');
    }
  }

  function validate() {
    const errs = {};
    if (!form.username.trim()) errs.username = 'Username is required.';
    if (!form.password || form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    if (form.password !== form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match.';
    }
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    setSuccess('');
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    try {
      await api.post('/auth/register', { username: form.username, password: form.password });
      setSuccess(`User "${form.username}" created.`);
      setForm({ username: '', password: '', confirmPassword: '' });
      loadUsers();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to create user.');
    }
  }

  async function handleDelete(id, username) {
    if (username === currentUsername) return; // safety, button is disabled anyway
    if (!window.confirm(`Delete user "${username}"?`)) return;
    try {
      await api.delete(`/auth/users/${id}`);
      loadUsers();
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to delete user.');
    }
  }

  return (
    <div className="page">
      <h2>Manage Users</h2>

      <div className="page-narrow" style={{ margin: '0 0 1.5rem 0', padding: 0, maxWidth: '450px' }}>
        <form onSubmit={handleSubmit} className="form" noValidate>
          <h3 style={{ marginTop: 0 }}>Add New User</h3>
          {serverError && <div className="error-box">{serverError}</div>}
          {success && <div className="success-box">{success}</div>}

          <label>Username</label>
          <input
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          {errors.username && <span className="field-error">{errors.username}</span>}

          <label>Password</label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {errors.password && <span className="field-error">{errors.password}</span>}

          <label>Confirm Password</label>
          <input
            type="password"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          />
          {errors.confirmPassword && <span className="field-error">{errors.confirmPassword}</span>}

          <button type="submit">Create User</button>
        </form>
      </div>

      <h3>Existing Users</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Username</th><th>Created</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}{u.username === currentUsername && ' (you)'}</td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="actions">
                  <button
                    className="link-btn danger"
                    disabled={u.username === currentUsername}
                    onClick={() => handleDelete(u.id, u.username)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {users.length === 0 && (
              <tr><td colSpan="3" className="empty">No users found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
