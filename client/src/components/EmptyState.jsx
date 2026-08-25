export default function EmptyState({ title, description, action }) {
  return (
    <div className="text-center py-20 px-6 border border-dashed border-stone-300 rounded-sm">
      <h3 className="font-display text-xl text-stone-900 mb-2">{title}</h3>
      {description && <p className="text-stone-500 max-w-md mx-auto mb-6">{description}</p>}
      {action}
    </div>
  );
}
