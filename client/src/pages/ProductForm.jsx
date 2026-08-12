import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    name: '', description: '', price: '', quantity: '', supplierId: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    api.get('/suppliers').then((res) => setSuppliers(res.data)).catch(() => {});
    if (isEdit) {
      api.get(`/products/${id}`).then((res) => {
        const p = res.data;
        setForm({
          name: p.name, description: p.description || '',
          price: p.price, quantity: p.quantity, supplierId: p.supplierId || ''
        });
        setExistingImage(p.imageUrl || '');
      });
    }
  }, [id, isEdit]);

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (form.price === '' || isNaN(form.price) || Number(form.price) < 0) {
      errs.price = 'Price must be a non-negative number.';
    }
    if (form.quantity === '' || isNaN(form.quantity) || Number(form.quantity) < 0) {
      errs.quantity = 'Quantity must be a non-negative number.';
    }
    if (!form.supplierId) errs.supplierId = 'Supplier is required.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (imageFile) data.append('image', imageFile);

    try {
      if (isEdit) {
        await api.put(`/products/${id}`, data);
      } else {
        await api.post('/products', data);
      }
      navigate('/products');
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      else setServerError(err.response?.data?.message || 'Failed to save product.');
    }
  }

  return (
    <div className="page-narrow">
      <h2>{isEdit ? 'Edit Product' : 'Add Product'}</h2>
      <form onSubmit={handleSubmit} className="form" noValidate>
        {serverError && <div className="error-box">{serverError}</div>}

        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        {errors.name && <span className="field-error">{errors.name}</span>}

        <label>Description</label>
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <label>Price</label>
        <input type="number" step="0.01" min="0" value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })} />
        {errors.price && <span className="field-error">{errors.price}</span>}

        <label>Quantity</label>
        <input type="number" min="0" value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
        {errors.quantity && <span className="field-error">{errors.quantity}</span>}

        <label>Supplier</label>
        <select value={form.supplierId} onChange={(e) => setForm({ ...form, supplierId: e.target.value })}>
          <option value="">-- Select Supplier --</option>
          {suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        {errors.supplierId && <span className="field-error">{errors.supplierId}</span>}

        <label>Product Image</label>
        {existingImage && <img src={existingImage} alt="current" className="thumb" />}
        <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />

        <button type="submit">{isEdit ? 'Update Product' : 'Create Product'}</button>
      </form>
    </div>
  );
}
