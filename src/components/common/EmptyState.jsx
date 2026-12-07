export default function EmptyState({ title, message, action }) {
  return (
    <div className="empty">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M8.5 11h5" /></svg>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </div>
  );
}
