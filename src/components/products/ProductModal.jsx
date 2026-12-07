import { useEffect, useState } from 'react';
import { CATEGORIES, STATUSES } from '../../data/products.js';

const blank = { name: '', description: '', category: CATEGORIES[0], price: '', status: 'Draft' };

export default function ProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState(product ? { ...product, price: String(product.price) } : blank);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Name is required';
    if (!form.description.trim()) err.description = 'Description is required';
    const price = Number(form.price);
    if (form.price === '' || Number.isNaN(price) || price < 0) err.price = 'Enter a valid price';
    setErrors(err);
    if (Object.keys(err).length) return;
    onSave({ ...form, name: form.name.trim(), description: form.description.trim(), price });
  };

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-label={product ? 'Edit product' : 'Add product'}>
        <h2>{product ? 'Edit product' : 'Add product'}</h2>
        <label>Name
          <input value={form.name} onChange={set('name')} placeholder="Product name" autoFocus />
          {errors.name && <span className="err">{errors.name}</span>}
        </label>
        <label>Description
          <textarea rows="3" value={form.description} onChange={set('description')} placeholder="Short description" />
          {errors.description && <span className="err">{errors.description}</span>}
        </label>
        <div className="row">
          <label>Category
            <select value={form.category} onChange={set('category')}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label>Status
            <select value={form.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          <label>Price (USD)
            <input type="number" min="0" step="0.01" value={form.price} onChange={set('price')} placeholder="0.00" />
            {errors.price && <span className="err">{errors.price}</span>}
          </label>
        </div>
        <div className="modal-actions">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary">{product ? 'Save changes' : 'Add product'}</button>
        </div>
      </form>
    </div>
  );
}
