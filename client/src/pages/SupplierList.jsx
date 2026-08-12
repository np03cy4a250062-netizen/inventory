import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

export default function SupplierList() {
  const [suppliers, setSuppliers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => { load(); }, []);

  async function load() {
    try {
      const res = await api.get('/suppliers');
      setSuppliers(res.data);
    } catch (err) {
      setError('Failed to load suppliers.');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this supplier? This will also delete their products.')) return;
    try {
      await api.delete(`/suppliers/${id}`);
      load();
    } catch (err) {
      setError('Failed to delete supplier.');
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Suppliers</h2>
        <Link to="/suppliers/new" className="btn">+ Add Supplier</Link>
      </div>
      {error && <div className="error-box">{error}</div>}
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Name</th><th>Contact Email</th><th>Phone</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.contactEmail}</td>
                <td>{s.phone}</td>
                <td className="actions">
                  <Link to={`/suppliers/${s.id}/edit`}>Edit</Link>
                  <button onClick={() => handleDelete(s.id)} className="link-btn danger">Delete</button>
                </td>
              </tr>
            ))}
            {suppliers.length === 0 && (
              <tr><td colSpan="4" className="empty">No suppliers found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
