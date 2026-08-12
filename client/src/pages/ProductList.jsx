import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState('');
  const [supplierId, setSupplierId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/suppliers').then((res) => setSuppliers(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line
  }, [search, supplierId]);

  async function loadProducts() {
    try {
      const params = {};
      if (search) params.search = search;
      if (supplierId) params.supplierId = supplierId;
      const res = await api.get('/products', { params });
      setProducts(res.data);
    } catch (err) {
      setError('Failed to load products.');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      loadProducts();
    } catch (err) {
      setError('Failed to delete product.');
    }
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Products</h2>
        <Link to="/products/new" className="btn">+ Add Product</Link>
      </div>

      {error && <div className="error-box">{error}</div>}

      <div className="filters">
        <input
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)}>
          <option value="">All Suppliers</option>
          {suppliers.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Supplier</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className={p.quantity < 5 ? 'low-stock' : ''}>
                <td>
                  {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="thumb" /> : '—'}
                </td>
                <td>
                  <Link to={`/products/${p.id}`}>{p.name}</Link>
                  {p.quantity < 5 && <span className="badge">Low Stock</span>}
                </td>
                <td>{p.Supplier ? p.Supplier.name : '—'}</td>
                <td>${Number(p.price).toFixed(2)}</td>
                <td>{p.quantity}</td>
                <td className="actions">
                  <Link to={`/products/${p.id}/edit`}>Edit</Link>
                  <button onClick={() => handleDelete(p.id)} className="link-btn danger">Delete</button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td colSpan="6" className="empty">No products found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
