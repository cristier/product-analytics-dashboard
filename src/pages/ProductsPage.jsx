import { useMemo, useState } from 'react';
import { useProducts } from '../data/ProductsContext.jsx';
import { CATEGORIES, STATUSES } from '../data/products.js';
import ProductTable from '../components/products/ProductTable.jsx';
import ProductModal from '../components/products/ProductModal.jsx';
import ConfirmDialog from '../components/products/ConfirmDialog.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Spinner from '../components/common/Spinner.jsx';
import { useSimulatedLoad } from '../components/common/useSimulatedLoad.js';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [status, setStatus] = useState('all');
  const [editing, setEditing] = useState(null); // null | 'new' | product
  const [deleting, setDeleting] = useState(null);
  const loading = useSimulatedLoad([], 400);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (status === 'all' || p.status === status) &&
        (!q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    );
  }, [products, query, category, status]);

  const clear = () => { setQuery(''); setCategory('all'); setStatus('all'); };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Products</h2>
          <p className="muted">Manage your catalogue — {products.length} products in total.</p>
        </div>
        <button className="btn primary" onClick={() => setEditing('new')}>+ Add product</button>
      </div>

      <div className="card">
        <div className="toolbar">
          <input className="search" type="search" placeholder="Search products…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search products" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
            <option value="all">All statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        {loading ? (
          <Spinner label="Loading products…" />
        ) : filtered.length === 0 ? (
          <EmptyState title="No products found" message="Try a different search or clear the filters." action={<button className="btn" onClick={clear}>Clear filters</button>} />
        ) : (
          <ProductTable products={filtered} onEdit={setEditing} onDelete={setDeleting} />
        )}
        {!loading && filtered.length > 0 && <div className="table-foot muted">Showing {filtered.length} of {products.length}</div>}
      </div>

      {editing && (
        <ProductModal
          product={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
          onSave={(data) => {
            if (editing === 'new') addProduct(data); else updateProduct(editing.id, data);
            setEditing(null);
          }}
        />
      )}
      {deleting && (
        <ConfirmDialog
          title="Delete product?"
          message={`“${deleting.name}” will be permanently removed from your catalogue.`}
          onCancel={() => setDeleting(null)}
          onConfirm={() => { deleteProduct(deleting.id); setDeleting(null); }}
        />
      )}
    </div>
  );
}
