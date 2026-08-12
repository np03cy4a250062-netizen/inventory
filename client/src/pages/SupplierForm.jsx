import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';

export default function SupplierForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', contactEmail: '', phone: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/suppliers/${id}`).then((res) => {
        const { name, contactEmail, phone } = res.data;
        setForm({ name, contactEmail, phone });
      });
    }
  }, [id, isEdit]);

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
      errs.contactEmail = 'A valid email is required.';
    }
    if (!form.phone.trim()) errs.phone = 'Phone number is required.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;

    try {
      if (isEdit) await api.put(`/suppliers/${id}`, form);
      else await api.post('/suppliers', form);
      navigate('/suppliers');
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      else setServerError(err.response?.data?.message || 'Failed to save supplier.');
    }
  }

  return (
    <div className="page-narrow">
      <h2>{isEdit ? 'Edit Supplier' : 'Add Supplier'}</h2>
      <form onSubmit={handleSubmit} className="form" noValidate>
        {serverError && <div className="error-box">{serverError}</div>}

        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        {errors.name && <span className="field-error">{errors.name}</span>}

        <label>Contact Email</label>
        <input type="email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
        {errors.contactEmail && <span className="field-error">{errors.contactEmail}</span>}

        <label>Phone</label>
        <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        {errors.phone && <span className="field-error">{errors.phone}</span>}

        <button type="submit">{isEdit ? 'Update Supplier' : 'Create Supplier'}</button>
      </form>
    </div>
  );
}
