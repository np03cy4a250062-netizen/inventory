import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/api';

export default function ProductView() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => setError('Failed to load product.'));
  }, [id]);

  if (error) return <div className="page"><div className="error-box">{error}</div></div>;
  if (!product) return <div className="page">Loading...</div>;

  return (
    <div className="page-narrow">
      <Link to="/products">&larr; Back to Products</Link>
      <h2>{product.name}</h2>
      {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="product-image" />}
      <p><strong>Description:</strong> {product.description || '—'}</p>
      <p><strong>Price:</strong> ${Number(product.price).toFixed(2)}</p>
      <p>
        <strong>Quantity:</strong> {product.quantity}
        {product.quantity < 5 && <span className="badge">Low Stock</span>}
      </p>
      <p><strong>Supplier:</strong> {product.Supplier ? product.Supplier.name : '—'}</p>
      <Link to={`/products/${product.id}/edit`} className="btn">Edit Product</Link>
    </div>
  );
}
