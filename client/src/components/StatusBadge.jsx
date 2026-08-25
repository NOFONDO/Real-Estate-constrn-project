const styles = {
  Available: 'bg-forest-100 text-forest-800',
  Sale: 'bg-forest-100 text-forest-800',
  Rent: 'bg-stone-100 text-stone-600',
  Reserved: 'bg-amber-100 text-amber-800',
  Sold: 'bg-stone-200 text-stone-600',
  Rented: 'bg-stone-200 text-stone-600',
  Completed: 'bg-forest-100 text-forest-800',
  Ongoing: 'bg-amber-100 text-amber-800',
  Upcoming: 'bg-stone-100 text-stone-600',
};

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full ${styles[status] || 'bg-stone-100 text-stone-600'}`}>
      {status}
    </span>
  );
}
