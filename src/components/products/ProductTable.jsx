
export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr><th>Product</th><th>Category</th><th className="num">Price</th><th>Status</th><th className="actions-col">Actions</th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                <div className="prod-name">{p.name}</div>
                <div className="prod-desc">{p.description}</div>
              </td>
              <td><span className="tag">{p.category}</span></td>
              <td className="num">{p.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</td>
              <td><span className={`status ${p.status.toLowerCase()}`}>{p.status}</span></td>
              <td className="actions-col">
                <button className="btn sm" onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`}>Edit</button>
                <button className="btn sm danger-ghost" onClick={() => onDelete(p)} aria-label={`Delete ${p.name}`}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
