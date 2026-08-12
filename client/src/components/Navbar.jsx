import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">Inventory System</div>
      <input type="checkbox" id="nav-toggle" className="nav-toggle" />
      <label htmlFor="nav-toggle" className="nav-burger">&#9776;</label>
      <div className="nav-links">
        <Link to="/products">Products</Link>
        <Link to="/suppliers">Suppliers</Link>
        {username && <Link to="/users">Manage Users</Link>}
        {username ? (
          <button onClick={handleLogout} className="link-btn">Logout ({username})</button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
